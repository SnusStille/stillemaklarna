import { julia } from "@/app/config/julia";
import { Mark, Visit } from "./Elements";

export function Footer() {
  return <footer>
    <div className="wrap">
      <a className="brand" href="#top" aria-label="Till sidans början"><Mark />{julia.name}</a>
      <p>Julia Stilles personliga presentationssida. Det här är inte en officiell webbplats för SkandiaMäklarna. Se <a href={julia.links.official}>mäklarprofilen</a> för aktuella bostäder.</p>
      <Visit href={julia.links.stilledev}>Developed by Stilledev</Visit>
    </div>
  </footer>;
}
