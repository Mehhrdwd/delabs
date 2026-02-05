declare module "aos" {
  interface AOSOptions {
    duration?: number;
    easing?: string;
    once?: boolean;
    anchorPlacement?: string;
  }
  const AOS: {
    init: (options?: AOSOptions) => void;
    refresh: () => void;
  };
  export default AOS;
}
