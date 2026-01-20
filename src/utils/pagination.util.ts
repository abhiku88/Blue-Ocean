import { Injectable } from '@nestjs/common';

@Injectable()
export class PaginationUtil {
  static paginate<T>(array: T[], page: number, pageSize: number): T[] {
    const startIndex = (page - 1) * pageSize;
    return array.slice(startIndex, startIndex + pageSize);
  }

  static getPaginationInfo(totalItems: number, page: number, pageSize: number) {
    const totalPages = Math.ceil(totalItems / pageSize);
    return {
      totalItems,
      totalPages,
      currentPage: page,
      pageSize,
    };
  }
}