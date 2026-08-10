import { Post } from "./post";


export interface PostResponse {
    data: Post[];
    totalRecords: number;
}