export interface HomeChartTooltipRow {
    color: string;
    name: string;
    value: string;
}
export declare const homeChartTooltipHtml: (header: string, rows: HomeChartTooltipRow[]) => string;
export declare const homeChartTooltipOptions: {
    trigger: "axis";
    confine: boolean;
    axisPointer: {
        type: "line";
        lineStyle: {
            color: string;
            type: "dashed";
            width: number;
        };
    };
    position: (point: number[], _params: unknown, _dom: unknown, _rect: unknown, size: {
        contentSize: number[];
        viewSize: number[];
    }) => number[];
    padding: number[];
    backgroundColor: string;
    borderWidth: number;
    extraCssText: string;
};
export declare const homeChartHoverSymbol: (color: string) => {
    symbol: string;
    symbolSize: number;
    itemStyle: {
        color: string;
        borderColor: string;
        borderWidth: number;
    };
    emphasis: {
        scale: boolean;
    };
};
