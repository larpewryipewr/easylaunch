package main

import (
	"embed"
	"flag"
	"fmt"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"time"
)

//go:embed docs
var files embed.FS

const address = "127.0.0.1:48143"
const origin = "http://" + address

func start(name string, args ...string) bool {
	c := exec.Command(name, args...)
	if c.Start() != nil {
		return false
	}
	go c.Wait()
	return true
}
func openApp(name string) bool {
	if name != "minecraft" && name != "modrinth" {
		return false
	}
	if runtime.GOOS == "windows" {
		if name == "minecraft" {
			for _, base := range []string{"ProgramFiles(x86)", "ProgramFiles"} {
				if p := os.Getenv(base); filepath.IsAbs(p) && start(filepath.Join(p, "Minecraft Launcher", "MinecraftLauncher.exe")) {
					return true
				}
			}
			return start("explorer.exe", "shell:AppsFolder\\Microsoft.4297127D64EC6_8wekyb3d8bbwe!Minecraft")
		}
		for _, base := range []string{"LOCALAPPDATA", "ProgramFiles"} {
			if p := os.Getenv(base); filepath.IsAbs(p) {
				for _, rel := range []string{"Modrinth App/Modrinth App.exe", "Programs/Modrinth App/Modrinth App.exe", "Modrinth App/ModrinthApp.exe"} {
					if start(filepath.Join(p, rel)) {
						return true
					}
				}
			}
		}
		return false
	}
	if name == "minecraft" {
		return start("minecraft-launcher") || start("flatpak", "run", "com.mojang.Minecraft")
	}
	return start("ModrinthApp") || start("modrinth-app") || start("flatpak", "run", "com.modrinth.ModrinthApp")
}
func handler(launch func(string) bool) http.Handler {
	content, err := fs.Sub(files, "docs")
	if err != nil {
		panic(err)
	}
	static := http.FileServer(http.FS(content))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Host != address {
			http.Error(w, "Invalid host", 403)
			return
		}
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Cache-Control", "no-cache")
		if r.Method == http.MethodPost {
			if r.Header.Get("Origin") != origin || r.Header.Get("X-EasyLauncher") != "1" {
				http.Error(w, "Forbidden", 403)
				return
			}
			apps := map[string]string{"/start/minecraft": "minecraft", "/start/modrinth": "modrinth"}
			app, ok := apps[r.URL.Path]
			if !ok || !launch(app) {
				http.NotFound(w, r)
				return
			}
			w.WriteHeader(204)
			return
		}
		if r.Method != "GET" && r.Method != "HEAD" {
			http.Error(w, "Method", 405)
			return
		}
		static.ServeHTTP(w, r)
	})
}
func main() {
	headless := flag.Bool("server", false, "Skip opening browser")
	flag.Parse()
	l, err := net.Listen("tcp4", address)
	if err != nil {
		log.Fatal(err)
	}
	fmt.Println("EasyLauncher 1.0   " + origin + "   Ctrl+C")
	if !*headless {
		if runtime.GOOS == "windows" {
			start("rundll32.exe", "url.dll,FileProtocolHandler", origin)
		} else {
			start("xdg-open", origin)
		}
	}
	server := http.Server{Handler: handler(openApp), ReadHeaderTimeout: 4 * time.Second, IdleTimeout: 60 * time.Second, MaxHeaderBytes: 16384}
	log.Fatal(server.Serve(l))
}
