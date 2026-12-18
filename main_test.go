package main

import (
	"net/http/httptest"
	"testing"
)

func TestStart(t *testing.T) {
	for _, v := range []struct {
		path, from string
		code       int
	}{{"minecraft", origin, 204}, {"modrinth", origin, 204}, {"other", origin, 404}, {"minecraft", "https://example.org", 403}} {
		r := httptest.NewRequest("POST", origin+"/start/"+v.path, nil)
		r.Header.Set("Origin", v.from)
		r.Header.Set("X-EasyLauncher", "1")
		w := httptest.NewRecorder()
		called := false
		handler(func(s string) bool { called = true; return true }).ServeHTTP(w, r)
		if w.Code != v.code || called != (v.code == 204) {
			t.Fatal(v, w.Code)
		}
	}
}
