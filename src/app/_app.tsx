import type { AppProps } from "next/app";
import { CharacterProvider } from "../context/CharacterContext";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CharacterProvider>
      <Component {...pageProps} />
    </CharacterProvider>
  );
}
