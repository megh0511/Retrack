package com.retrack.retrack.controller;

import com.retrack.retrack.entity.Favorite;
import com.retrack.retrack.repository.FavoriteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "http://localhost:5173")
public class FavoriteController {
    @Autowired
    private FavoriteRepository favoriteRepository;

    @GetMapping("/user/{userId}")
    public List<Favorite> getFavorites(@PathVariable Long userId) {
        return favoriteRepository.findByUserId(userId);
    }

    @PostMapping("/toggle")
    public void toggleFavorite(@RequestBody Favorite favorite) {
        Optional<Favorite> existing = favoriteRepository.findByUserIdAndBookId(favorite.getUserId(), favorite.getBookId());
        if (existing.isPresent()) {
            favoriteRepository.delete(existing.get());
        } else {
            favoriteRepository.save(favorite);
        }
    }

    @GetMapping("/check")
    public boolean isFavorite(@RequestParam Long userId, @RequestParam Long bookId) {
        return favoriteRepository.findByUserIdAndBookId(userId, bookId).isPresent();
    }
}
