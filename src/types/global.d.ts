export {};

declare global {
  interface String {
    slugify(): string;
  }
}
