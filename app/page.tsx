import SearchInput from "./components/specific/SearchInput";

export default function Home() {
  return (
     <div className="flex flex-col justify-center items-center gap-3 max-w-3xl h-full mx-auto">
      <h1 className="text-3xl font-bold text-center">Search Your Book Here</h1>
      <SearchInput/>
     </div>
  );
}
