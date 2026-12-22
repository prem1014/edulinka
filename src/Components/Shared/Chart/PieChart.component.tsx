import React from 'react';
import Chart from "react-google-charts";

interface IProps {
    data: Array<any>;
    options: any;
}

const MSPieChart: React.FC<IProps> = (props: IProps) => {
    return (
        <Chart
            width={'500px'}
            height={'300px'}
            chartType="PieChart"
            loader={<div>Loading Chart</div>}
            data={props.data}
            options={props.options}
            rootProps={{ 'data-testid': '1' }}
        />
    )
}

export default MSPieChart;