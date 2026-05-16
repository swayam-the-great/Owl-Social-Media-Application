import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import SearchIcon from "@mui/icons-material/Search";
import { Avatar } from "@mui/material";
import { searchUser } from "../../Store/Auth/Action";
import { useNavigate } from "react-router-dom";

const ExplorePage = () => {
  const { auth, theme } = useSelector((store) => store);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearchUser = (event) => {
    setSearch(event.target.value);
    dispatch(searchUser(event.target.value));
  };

  const navigateToProfile = (id) => {
    navigate(`/profile/${id}`);
    setSearch("");
  };

  return (
    <div className={theme.currentTheme === "dark" ? "space-y-5 text-[#d7e8ff]" : "space-y-5 text-slate-900"}>
      <section>
        <h1 className={theme.currentTheme === "dark" ? "py-5 text-2xl font-bold tracking-tight text-[#f4f8ff]" : "py-5 text-2xl font-bold tracking-tight text-slate-900"}>
          Explore
        </h1>
        <p className={theme.currentTheme === "dark" ? "text-sm text-[#9eb6d6]" : "text-sm text-slate-500"}>
          Search profiles and discover people
        </p>
      </section>

      <section className={`relative rounded-[28px] border p-5 ${theme.currentTheme === "dark" ? "border-white/10 bg-[#0a0a0a]" : "border-slate-200 bg-white"}`}>
        <div className="relative flex items-center">
          <input
            value={search}
            onChange={handleSearchUser}
            type="text"
            placeholder="Search profiles"
            className={`py-3 rounded-full outline-none w-full pl-12 border shadow-sm ${theme.currentTheme === "dark" ? "bg-[#0a0a0a] text-[#d7e8ff] border-white/10" : "bg-[#ffffff] text-slate-700 border-slate-200"}`}
          />
          <span className="absolute top-0 left-0 pl-3 pt-3">
            <SearchIcon className={theme.currentTheme === "dark" ? "text-[#7fb5ff]" : "text-[#1d4ed8]"} />
          </span>
        </div>

        <div className="mt-5 space-y-3">
          {search && auth.searchResult?.length > 0 ? (
            auth.searchResult.map((item) => (
              <div
                key={item.id}
                onClick={() => navigateToProfile(item.id)}
                className={`flex items-center gap-3 rounded-2xl p-3 cursor-pointer transition ${theme.currentTheme === "dark" ? "hover:bg-white/5" : "hover:bg-slate-100"}`}
              >
                <Avatar alt={item.fullName} src={item.image} />
                <div>
                  <p className={theme.currentTheme === "dark" ? "font-semibold text-[#f4f8ff]" : "font-semibold text-slate-900"}>{item.fullName}</p>
                  <p className={theme.currentTheme === "dark" ? "text-sm text-[#9eb6d6]" : "text-sm text-slate-500"}>
                    @{item.fullName.split(" ").join("_").toLowerCase()}
                  </p>
                </div>
              </div>
            ))
          ) : search ? (
            <p className={theme.currentTheme === "dark" ? "text-sm text-[#9eb6d6]" : "text-sm text-slate-500"}>
              No profiles found
            </p>
          ) : (
            <p className={theme.currentTheme === "dark" ? "text-sm text-[#9eb6d6]" : "text-sm text-slate-500"}>
              Start typing to find profiles
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default ExplorePage;
