import { SearchBar } from "./components/SearchBar";
import { FilterPanel } from "./components/FilterPanel";
import { List } from "./components/List";

export const Home = () => {
  return (
    <main>
      <div className="home">
        <SearchBar />
        <div className="home_panel">
          <FilterPanel />
        </div>
        <div className="home_content">
          <List />
        </div>
      </div>
    </main>
  );
};
