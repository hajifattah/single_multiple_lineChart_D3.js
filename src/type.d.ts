type Data = Array<number | null>;
interface IData {
  title: string;
  data: Array<Data>;
}

type DataMultiple = [number, [number | null, number | null, number | null]];
interface IDataMultiple {
  title: string;
  data: Array<DataMultiple>;
}

interface IAllData {
  title: string;
  data: Array<DataMultiple | Data>
}
interface IMultipleProps{
  blue : Array<Array<number>>;
  green : Array<Array<number>>;
  red : Array<Array<number>>
}