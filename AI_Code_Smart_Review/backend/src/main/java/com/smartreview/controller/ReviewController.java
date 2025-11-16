package com.smartreview.controller;

import com.smartreview.model.CodeReview;
import com.smartreview.service.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {
    private final ReviewService service;

    public ReviewController(ReviewService service) { this.service = service; }

    @PostMapping("/analyze")
    public ResponseEntity<CodeReview> analyze(@RequestBody AnalyzeRequest req) {
        CodeReview saved = service.analyzeAndSave(req.filename, req.code, req.language);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/")
    public ResponseEntity<List<CodeReview>> all() { return ResponseEntity.ok(service.listAll()); }

    // request DTO
    public static class AnalyzeRequest {
        public String filename;
        public String code;
        public String language;
    }
}