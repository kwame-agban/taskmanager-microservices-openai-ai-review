import { ChangeDetectorRef, Component, isDevMode } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { CodeReviewService } from '../services/code-review.service';

@Component({
  selector: 'app-ai-code-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-code-review.html',
  styleUrl: './ai-code-review.css'
})
export class AiCodeReviewComponent {
  isDev = isDevMode();

  fileName = '';
  language = 'java';
  code = '';
  review = '';
  loading = false;

  constructor(
    private codeReviewService: CodeReviewService,
    private cdr: ChangeDetectorRef
  ) {}

  reviewCode(): void {
    if (!this.code.trim() || this.loading) {
      return;
    }

    this.loading = true;
    this.review = '';

    console.log('DEBUT REVUE IA - loading =', this.loading);

    this.codeReviewService.reviewCode({
      fileName: this.fileName?.trim() || 'Code.java',
      language: this.language,
      code: this.code
    })
    .pipe(
      finalize(() => {
        this.loading = false;
        console.log('FINALIZE EXECUTE - loading =', this.loading);

        // Force la mise à jour de l'interface au cas où Angular ne rafraîchit pas la vue.
        this.cdr.detectChanges();
      })
    )
    .subscribe({
      next: response => {
        console.log('REPONSE RECUE', response);
        this.review = response?.review || 'Aucune revue retournée par le service IA.';
      },
      error: err => {
        console.error('Erreur revue de code IA', err);
        this.review = 'Erreur lors de la revue de code IA.';
      }
    });
  }
}
