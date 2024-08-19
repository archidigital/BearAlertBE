export class ListHelper {
    static removeDuplicates<T extends number | string>(values: T[]): T[] {
        return [...new Set(values)];
    }
}
