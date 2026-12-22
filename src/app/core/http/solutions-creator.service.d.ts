import { HttpClient } from '@angular/common/http';
import { RequestConfig } from '@core/http/http-utils';
import { Observable } from 'rxjs';
import { SolutionCreatorInfo, SolutionDataKey, SolutionDataValues, SolutionInfo, SolutionInstallProgress, SolutionInstallResult, SolutionStep, SolutionUpdateRequest } from '@shared/models/solution-creator.models';
import * as i0 from "@angular/core";
export declare class SolutionsCreatorService {
    private http;
    constructor(http: HttpClient);
    getSolutionById(solutionId: string, config?: RequestConfig): Observable<SolutionCreatorInfo>;
    startSolution(config?: RequestConfig): Observable<SolutionCreatorInfo>;
    clearStep(solutionId: string, step: SolutionStep, config?: RequestConfig): Observable<void>;
    stopSolution(solutionId: string, config?: RequestConfig): Observable<boolean>;
    createSolution(solutionId: string, config?: RequestConfig): Observable<SolutionCreatorInfo>;
    chatSolution(solutionId: string, step: SolutionStep, msg: string, config?: RequestConfig, resources?: string[]): Observable<SolutionCreatorInfo>;
    updateSolutionData(solutionId: string, dataKey: SolutionDataKey, msg: SolutionDataValues, config?: RequestConfig): Observable<SolutionCreatorInfo>;
    installSolution(solutionId: string, config?: RequestConfig): Observable<SolutionInstallResult>;
    uninstallSolution(solutionId: string, config?: RequestConfig): Observable<SolutionCreatorInfo>;
    getSolutions(config?: RequestConfig): Observable<Array<SolutionInfo>>;
    deleteSolution(solutionId: string, config?: RequestConfig): Observable<void>;
    updateSolution(solutionId: string, request: SolutionUpdateRequest, config?: RequestConfig): Observable<void>;
    getInstallProgress(solutionId: string, config?: RequestConfig): Observable<SolutionInstallProgress>;
    static ɵfac: i0.ɵɵFactoryDeclaration<SolutionsCreatorService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<SolutionsCreatorService>;
}
