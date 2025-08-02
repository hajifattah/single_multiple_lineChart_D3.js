import * as d3 from "d3";
import { useEffect, useRef } from "react";

export const Chart: React.FC<{
  multipleData?: IMultipleProps;
  singleData?: Data[];
}> = ({ singleData, multipleData }) => {
  const width = 1640;
  const height = 700;
  const marginTop = 20;
  const marginRight = 20;
  const marginBottom = 30;
  const marginLeft = 40;

  // concat multiple chart to find min and max of axis value
  const AllMultipleData = multipleData
    ? multipleData.blue.concat(multipleData.green, multipleData.red)
    : undefined;
  const minYDomainMultiple =
    AllMultipleData && d3.min(AllMultipleData, (d) => d[1])! < 0
      ? d3.min(AllMultipleData, (d) => d[1])!
      : 0;
  const maxYDomainMultiple = AllMultipleData
    ? d3.max(AllMultipleData, (d) => d[1])
    : undefined;

  //min and max of axis value in single chart
  const minYDomainSingle = singleData
    ? Math.floor(d3.min(singleData, (d) => d[1])!)
    : undefined;
  const maxYDomainSingle = singleData
    ? Math.ceil(d3.max(singleData!, (d) => d[1])!)
    : undefined;

  // create xScale and yScale with domain and range
  const xScale = d3.scaleLinear(
    [
      0,
      d3.max(
        (singleData ? singleData : AllMultipleData) as
          | Data[]
          | Array<Array<number>>,
        (d) => d[0]
      )!,
    ],
    [marginLeft, width - marginRight]
  );
  const yScale = d3.scaleLinear(
    [
      (minYDomainSingle ? minYDomainSingle : minYDomainMultiple)!,
      (maxYDomainSingle ? maxYDomainSingle : maxYDomainMultiple)!,
    ],
    [height - marginBottom, marginTop]
  );

  //   create line of points
  const line = d3
    .line<Data>(
      (d) => xScale(d[0]!),
      (d) => yScale(d[1]!)
    )
    .defined((d) => d[1] !== null)
    .curve(d3.curveMonotoneX);

  // draw x and y axis
  const gx = useRef<SVGGElement>(null);
  const gy = useRef<SVGGElement>(null);
  useEffect(() => {
    if (gx.current) d3.select(gx.current).call(d3.axisBottom(xScale));
  });
  useEffect(() => {
    if (gy.current) d3.select(gy.current).call(d3.axisLeft(yScale));
  });

  return (
    <>
      <svg width={width} height={height}>
        <g ref={gx} transform={`translate(0,${yScale(0)})`} />
        <g ref={gy} transform={`translate(${marginLeft},0)`} />
        {multipleData ? (
          Object.keys(multipleData).map((color, i) => (
            <path
              key={i}
              fill="none"
              stroke={color.toString()}
              strokeWidth="2"
              d={
                (color === "blue"
                  ? line(multipleData.blue)
                  : color === "green"
                  ? line(multipleData.green)
                  : line(multipleData.red)) ?? undefined
              }
            />
          ))
        ) : (
          <path
            fill="none"
            stroke="darkgreen"
            strokeWidth="2"
            d={line(singleData!) ?? undefined}
          />
        )}
      </svg>
    </>
  );
};
