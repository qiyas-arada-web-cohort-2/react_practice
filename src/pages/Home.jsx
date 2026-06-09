import { useRef, useEffect } from "react";
function Home() {
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();
  }, []);
  return (
    <>
      <h1>Home Page</h1>
      <input ref={inputRef} placeholder="I get focused automatically" />
    </>
  );
}
export default Home;
