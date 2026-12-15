import Current from "./comps/Current";
import Toggle from "./comps/Toggle";
import ThemeContext from "./ThemeContextProvider";

export default function Theme() {
  return (
    <div>
      <ThemeContext>
        <Current />
        <Toggle />
      </ThemeContext>
    </div>
  );
}
