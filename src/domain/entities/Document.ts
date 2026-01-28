export class Document {
    constructor(
        public readonly id: number,
        public readonly filename: string,
        public readonly path: string,
        public readonly mimetype: string,
        public readonly employeeId: number,
        public readonly createdAt?: Date,
        public readonly updatedAt?: Date
    ) { }
}
