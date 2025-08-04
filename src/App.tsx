import { Chart } from "./components/Chart";
import { allData } from "./data/allData";

function App() {
  const singleChart: Data[] = [];
  const blueLine: number[][] = [];
  const greenLine: number[][] = [];
  const redLine: number[][] = [];

  // split each element based on length of array (wanted in case of question) to single chart and multiple chart(for three colors)
  allData.forEach((obj) =>
    obj.data.forEach((element) => {
      if (Array.isArray(element[1])) {
        const index = element[1].findIndex((data) => data !== null);
        index === 0
          ? blueLine.push([element[0]!, element[1][index] as number])
          : index === 1
          ? greenLine.push([element[0]!, element[1][index] as number])
          : redLine.push([element[0]!, element[1][index] as number]);
      } else {
        singleChart.push([element[0]!, element[1]]);
      }
    })
  );

  return (
    <div className="w-[1640px]">
      <div>
        <h3 className="text-center text-white font-bold italic tracking-wider py-2 bg-fuchsia-950">
          Mohammad hajifattah{" "}
          <span className="text-xs font-semibold align-sub">2025/08/02</span>
        </h3>
      </div>
      {/* <Circle/> */}
      {allData.map((obj, i) => (
        <div key={i}>
          <h3
            className={`font-bold text-2xl text-yellow-800 text-center bg-amber-100 py-2 ${
              obj.title !== "acceleration z1" ? "mt-4" : ""
            }`}
          >
            {obj.title}{" "}
          </h3>
          {obj.title === "acceleration z1" ? (
            <Chart singleData={singleChart} />
          ) : (
            <Chart
              multipleData={{ blue: blueLine, green: greenLine, red: redLine }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
