import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Post } from '../models/post';
import { map, Subject } from 'rxjs';
import { PostResponse } from '../models/postresponse';

@Service()
export class Postadd {
    private http = inject(HttpClient);
    private liveFeedSubject = new Subject<Post>();
    liveFeed$ = this.liveFeedSubject.asObservable();

    // private dbSubject = new Subject<Postadd[]>();
    // dbFeed$ = this.dbSubject.asObservable();


    getApprovedPosts(first: number, rows: number) {
        return this.http.get<any[]>('./approved-posts.json').pipe(map((posts) => {
            debugger
            const data = posts.slice(first, first + rows);
            return { data: data, totalRecords: posts.length }
        }));
        //this.dbSubject.next(feed);
    }

    sendLiveFeed(post: Post) {
        this.liveFeedSubject.next(post);
    }
}
