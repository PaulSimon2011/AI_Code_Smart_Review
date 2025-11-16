package com.smartreview.service;

import com.smartreview.model.CodeReview;
import com.smartreview.repository.CodeReviewRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReviewService {

    private final CodeReviewRepository repo;

    public ReviewService(CodeReviewRepository repo) { this.repo = repo; }

    public CodeReview analyzeAndSave(String filename, String code, String language) {
        // TODO: Replace this placeholder analysis with a real AI integration (OpenAI, local LLM, etc.)
        String review = generatePlaceholderReview(code, language);

        CodeReview cr = new CodeReview();
        cr.setFilename(filename);
        cr.setCode(code);
        cr.setLanguage(language);
        cr.setReview(review);

        return repo.save(cr);
    }

    public List<CodeReview> listAll() { return repo.findAll(); }

    private String generatePlaceholderReview(String code, String language) {
        StringBuilder sb = new StringBuilder();
        sb.append("Automated review (placeholder):\n");
        sb.append("- Detected language: ").append(language).append("\n");
        sb.append("- Lines: ").append(code.split("\\r?\\n").length).append("\n");
        sb.append("- Suggestions:\n");
        sb.append("  * Ensure proper naming conventions\n");
        sb.append("  * Validate inputs and handle errors\n");
        sb.append("  * Add comments for complex logic\n");
        sb.append("  * Consider performance for large inputs\n");
        return sb.toString();
    }
}