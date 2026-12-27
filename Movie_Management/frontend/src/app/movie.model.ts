export interface Movie {
  _id: string;
  name: string;
  year: number | string;
  desc: string;
  isDeleted?: boolean;
}

export type MovieInput = Pick<Movie, 'name' | 'year' | 'desc'>;
