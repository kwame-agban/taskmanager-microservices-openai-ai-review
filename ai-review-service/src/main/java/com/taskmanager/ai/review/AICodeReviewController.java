package com.taskmanager.ai.review;

import com.taskmanager.ai.common.AIModelClient;
import com.taskmanager.ai.review.CodeReviewRequest;
import com.taskmanager.ai.review.CodeReviewResponse;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai/review")
public class AICodeReviewController {

  private final AIModelClient aiClient;

  public AICodeReviewController(AIModelClient aiClient) {
    this.aiClient = aiClient;
  }

  @PostMapping("/code")
  public CodeReviewResponse reviewCode(@RequestBody CodeReviewRequest request) {
    String prompt = """
                Tu es un reviewer senior Java / Spring Boot / Angular.

                Analyse ce fichier :
                Nom du fichier : %s
                Langage : %s

                Code :
                %s

                Retourne une revue structurée avec :
                1. Niveau de risque : LOW, MEDIUM ou HIGH
                2. Résumé
                3. Problèmes détectés
                4. Suggestions concrètes
                5. Proposition de code amélioré si utile
                """.formatted(
      request.fileName(),
      request.language(),
      request.code()
    );

    return new CodeReviewResponse(aiClient.callModel(prompt));
  }

  @PostMapping("/review")
  public String reviewDiff(@RequestBody String diff) {
    String prompt = "Analyse ce diff de code Java et propose des suggestions d'amélioration:\n" + diff;
    return aiClient.callModel(prompt);
  }
}
