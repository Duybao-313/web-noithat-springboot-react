import type { Pageables } from "./Pageable";

export type PageResponse<T>={
content:T[];
metadata:Pageables;
}