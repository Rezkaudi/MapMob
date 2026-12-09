import { Observable } from 'rxjs';
import { AdminAccess } from '../models/admin-access';

export abstract class AdminAccessRepository {
  abstract getAdminAccess(): Observable<AdminAccess>;
}
