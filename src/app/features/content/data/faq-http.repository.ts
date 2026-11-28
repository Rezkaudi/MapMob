import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL } from '../../../core/config/api-base-url';
import { LiveEnvelope } from '../../../core/http/live-envelope';
import { FaqQuestion } from '../models/faq-question';
import { FaqQuestionDraft } from '../models/faq-question-draft';
import { FaqRepository } from './faq.repository';
import { toLiveFaqBody } from './live-content-page-bodies';
import { toFaqQuestion } from './live-content-page-mapping';
import { LiveFaqQuestion } from './live-faq-question';

@Injectable()
export class FaqHttpRepository implements FaqRepository {
  private readonly httpClient = inject(HttpClient);
  private readonly faqUrl = `${inject(API_BASE_URL)}/admin/content/faq`;

  getQuestions(): Observable<readonly FaqQuestion[]> {
    return this.httpClient
      .get<LiveEnvelope<readonly LiveFaqQuestion[]>>(this.faqUrl)
      .pipe(map(({ data }) => data.map(toFaqQuestion)));
  }

  addQuestion(draft: FaqQuestionDraft): Observable<FaqQuestion> {
    return this.httpClient
      .post<LiveEnvelope<LiveFaqQuestion>>(this.faqUrl, toLiveFaqBody(draft))
      .pipe(map(({ data }) => toFaqQuestion(data)));
  }

  updateQuestion(id: string, draft: FaqQuestionDraft): Observable<FaqQuestion> {
    return this.httpClient
      .post<LiveEnvelope<LiveFaqQuestion>>(`${this.faqUrl}/${id}`, {
        ...toLiveFaqBody(draft),
        _method: 'PUT',
      })
      .pipe(map(({ data }) => toFaqQuestion(data)));
  }

  deleteQuestion(id: string): Observable<void> {
    return this.httpClient.delete(`${this.faqUrl}/${id}`).pipe(map(() => undefined));
  }
}
