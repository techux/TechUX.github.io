declare module "aos" {
  const AOS: {
    init(options?: {
      duration?: number;
      once?: boolean;
      mirror?: boolean;
    }): void;
  };

  export default AOS;
}
