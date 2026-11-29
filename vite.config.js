import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                index:          resolve(__dirname, "index.html"),
                loginSignup:    resolve(__dirname, "loginSignup.html"),
                home:           resolve(__dirname, "home.html"),
                book:           resolve(__dirname, "book.html"),
                books:          resolve(__dirname, "books.html"),
                create_book:    resolve(__dirname, "create_book.html"),
                create_recipe:  resolve(__dirname, "create_recipe.html"),
                favorites:      resolve(__dirname, "favorites.html"),
                profile:      resolve(__dirname, "profile.html"),
                recipe:      resolve(__dirname, "recipe.html")
            }
        }
    }
});