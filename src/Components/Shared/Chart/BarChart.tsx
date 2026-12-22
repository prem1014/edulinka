import React from 'react';
import Chart from "react-google-charts";

const MSBarChart = (props: any) => {
    return (
        <Chart
            width={'100%'}
            height={'300px'}
            chartType="Bar"
            loader={<div>Loading Chart</div>}
            data={props.chartData}
            options={props.options}
            // For tests
            rootProps={{ 'data-testid': '2' }}
        />
    )
}

export default MSBarChart;