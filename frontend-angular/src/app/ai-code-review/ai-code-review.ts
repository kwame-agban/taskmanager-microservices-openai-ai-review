import { Component, isDevMode } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CodeReviewService } from '../services/code-review.service';

@Component({
  selector: 'app-ai-code-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-code-review.html'
})
export class AiCodeReviewComponent {
  isDev = isDevMode();

  fileName = '';
  language = 'java';
  code = '';
  review = '';
  loading = false;

  constructor(private codeReviewService: CodeReviewService) {}

  reviewCode(): void {
    if (!this.code.trim()) {
      return;
    }

    this.loading = true;
    this.review = '';

    this.codeReviewService.reviewCode({
      fileName: this.fileName,
      language: this.language,
      code: this.code
    }).subscribe({
      next: response => {
        this.review = response.review;
        this.loading = false;
      },
      error: err => {
        console.error(err);
        this.review = 'Erreur lors de la revue de code IA';
        this.loading = false;
      }
    });
  }
}
