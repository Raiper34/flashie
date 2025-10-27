import { Injectable } from '@angular/core';
import {createStore} from "@ngneat/elf";
import {
  deleteEntities, selectAllEntities, selectEntities,
  selectEntityByPredicate, UIEntitiesRef, unionEntities,
  upsertEntities,
  withEntities, withUIEntities
} from "@ngneat/elf-entities";
import {Socket} from "ngx-socket-io";
import {Observable, tap} from "rxjs";
import {HttpClient} from "@angular/common/http";

interface Example {
  id: number;
  name: string;
}
interface ExampleUI {
  id: number;
  opened: boolean;
}
const STORE_NAME = 'example';
const ENDPOINT = '/api/example';
enum WsOperation {
  New = 'new',
  Update = 'update',
  Delete = 'delete',
}

@Injectable({
  providedIn: 'root'
})
export class ExampleService {

  private store = createStore(
    { name: STORE_NAME },
    withEntities<Example>(),
    withUIEntities<ExampleUI>()
  );

  all$ = this.store.combine({
    entities: this.store.pipe(selectAllEntities()),
    UIEntities: this.store.pipe(selectEntities({ ref: UIEntitiesRef })),
  }).pipe(unionEntities());

  getById(id: number): Observable<Example | undefined> {
    return this.store.pipe(selectEntityByPredicate(item => item.id === id));
  }

  constructor(
    private readonly http: HttpClient,
    private readonly socket: Socket,
  ) {
    this.initWsConnection();
  }

  fetchAll(): void {
    this.http.get<Example[]>(ENDPOINT).pipe(tap((data: Example[]) => this.store.update(upsertEntities(data)))).subscribe();
  }

  delete(id: number): void {
    this.http.delete(`${ENDPOINT}/${id}`).subscribe();
  }

  private initWsConnection(): void {
    this.socket.on(WsOperation.Update, (track: Example) => this.store.update(upsertEntities(track)));
    this.socket.on(WsOperation.Delete, ({id}: {id: number}) => this.store.update(deleteEntities(id)));
    this.socket.on(WsOperation.New, (example: Example) => this.store.update(upsertEntities([example])));
  }
}
