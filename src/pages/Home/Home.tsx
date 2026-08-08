import { FilterPanel } from "./components/FilterPanel";
import { List } from "./components/List";
import { SearchBar } from "./components/SearchBar";
import "./home.scss";

export const Home = () => {
  return (
    <main>
      <div className="home_container">
        <SearchBar />
        <div className="home_panel">
          <FilterPanel />
          <div className="home_content">
            <List />
          </div>
        </div>
      </div>
    </main>
  );
};
