/**
 * Lays letter indices out as a triangle: one in the first row, two in the second, and so on.
 * A count that is not triangular leaves a shorter last row.
 *
 * @param count - number of letters
 */
export function triangleRows(count: number): number[][] {
    const rows: number[][] = [];
    let next = 0;
    for (let size = 1; next < count; size++) {
        const row: number[] = [];
        for (let i = 0; i < size && next < count; i++) {
            row.push(next);
            next++;
        }
        rows.push(row);
    }
    return rows;
}
