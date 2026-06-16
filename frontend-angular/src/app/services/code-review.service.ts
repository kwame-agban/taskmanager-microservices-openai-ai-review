import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CodeReviewRequest {
  fileName: string;
  language: string;
  code: string;
}

export interface CodeReviewResponse {
  review: string;
}

@Injectable({
  providedIn: 'root'
})
export class CodeReviewService {

  constructor(private http: HttpClient) {}

  reviewCode(request: CodeReviewRequest): Observable<CodeReviewResponse> {
    return this.http.post<CodeReviewResponse>('/api/ai/review/code', request);
  }
}
