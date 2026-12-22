import { ChangeDetectorRef, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { AppState } from '@core/core.state';
import { DialogComponent } from '@shared/components/dialog.component';
import { UntypedFormGroup } from '@angular/forms';
import { MatStepper } from '@angular/material/stepper';
import { StepperSelectionEvent } from '@angular/cdk/stepper';
import { TranslateService } from '@ngx-translate/core';
import { MpItemVersionView } from '@shared/models/iot-hub/iot-hub-version.models';
import { DeviceInstalledItemDescriptor, DevicePackageEntityState } from '@shared/models/iot-hub/iot-hub-installed-item.models';
import { IotHubApiService } from '@core/http/iot-hub-api.service';
import { DeviceProfileService } from '@core/http/device-profile.service';
import { DeviceService } from '@core/http/device.service';
import { DashboardService } from '@core/http/dashboard.service';
import { RuleChainService } from '@core/http/rule-chain.service';
import { ConverterService } from '@core/http/converter.service';
import { IntegrationService } from '@core/http/integration.service';
import { DialogService } from '@core/services/dialog.service';
import { AiDashboardGenerationService } from '@home/components/ai/ai-dashboard-generation.service';
import { ResourcesService } from '@core/services/resources.service';
import { DeviceInstallStep, DevicePackageInfo, EntityStepOutput, EntityStepProgress, FormFieldDefinition } from '@shared/models/iot-hub/device-package.models';
import * as i0 from "@angular/core";
export interface DeviceInstallDialogData {
    item: MpItemVersionView;
    reviewMode?: boolean;
    selectedInstallMethod?: string;
    reviewed?: DeviceInstalledItemDescriptor;
    entityGroupId?: string;
    customerId?: string;
    update?: DeviceInstallUpdate;
}
/** Update: an entity the installed version has for a step. */
interface PreviousEntity {
    output: EntityStepOutput;
    useExisting: boolean;
    shared: boolean;
    resolution: string;
    state?: DevicePackageEntityState;
}
/** What an update or install does with the entity of a step, decided on its progress step before anything changes. */
interface EntityStepPlan {
    action: 'keep' | 'overwrite' | 'create';
    previous?: PreviousEntity;
    shared?: boolean;
    modified?: boolean;
    existing?: EntityStepOutput;
    resolution?: string;
    confirmed: boolean;
    version?: number;
    current?: any;
}
/**
 * The installed package an update changes. The steps of the new version change the entities
 * the package created in place, so the device keeps its id, credentials and history.
 */
export interface DeviceInstallUpdate {
    installedItemId: string;
    descriptor: DeviceInstalledItemDescriptor;
    fromVersionId: string;
    fromVersion: string;
}
export type WizardStepType = 'connectivity' | 'placeholder' | 'instruction' | 'form' | 'progress';
export interface WizardStep {
    type: WizardStepType;
    label: string;
    rawSteps: DeviceInstallStep[];
    completed: boolean;
    markdown?: string;
    formFields?: FormFieldDefinition[];
    extraFormFields?: FormFieldDefinition[];
    stateKey?: string;
    newFieldKeys?: Set<string>;
    formGroup?: UntypedFormGroup;
    connectionCheck?: ConnectionCheck | null;
    entitySteps?: EntityStepProgress[];
    progressError?: string;
    progressDone?: boolean;
    reviewing?: boolean;
    checking?: boolean;
    applying?: boolean;
}
export interface ConnectionCheck {
    template: string;
    status: 'idle' | 'checking' | 'success' | 'error';
    checkedValues?: string;
}
export declare class TbDeviceInstallDialogComponent extends DialogComponent<TbDeviceInstallDialogComponent> implements OnInit, OnDestroy {
    protected store: Store<AppState>;
    protected router: Router;
    protected dialogRef: MatDialogRef<TbDeviceInstallDialogComponent>;
    data: DeviceInstallDialogData;
    private cdr;
    private deviceProfileService;
    private deviceService;
    private dashboardService;
    private ruleChainService;
    private iotHubApiService;
    private converterService;
    private integrationService;
    private aiDashboardGenerationService;
    private dialogService;
    private translate;
    private resourcesService;
    stepper: MatStepper;
    loading: boolean;
    packageInfo: DevicePackageInfo;
    zipFiles: Map<string, string>;
    zipImages: Map<string, string>;
    availableInstallMethods: string[];
    selectedInstallMethod: string | null;
    installMethodLabels: Map<string, string>;
    installMethodIcons: Map<string, string>;
    wizardSteps: WizardStep[];
    wizardStarted: boolean;
    reviewMode: boolean;
    allowAiDashboardGenerate: boolean;
    /**
     * Set once the server has installed or updated the package. From that moment every way out of
     * the wizard — including the header X and the Cancel button on a still-pending later step —
     * has to report 'installed', or the caller keeps showing pre-install counts and badges.
     */
    private packageInstalled;
    readonly modifiedHintText: {
        before: string;
        link: string;
        after: string;
    };
    private closed;
    private updateStates;
    private previousFiles;
    private previousPackageInfo;
    private entityPlans;
    private checkRun;
    formValues: Record<string, any>;
    private formTemplateSubscriptions;
    entityOutputs: Map<string, EntityStepOutput>;
    transportVars: Record<string, string>;
    private pendingRoutingKey;
    private transportHostSources;
    private formFieldDefs;
    private hostFieldProtocol;
    gatewayDockerComposeContent: string | null;
    resolveMarkdownVariable: (key: string) => string | undefined;
    constructor(store: Store<AppState>, router: Router, dialogRef: MatDialogRef<TbDeviceInstallDialogComponent>, data: DeviceInstallDialogData, cdr: ChangeDetectorRef, deviceProfileService: DeviceProfileService, deviceService: DeviceService, dashboardService: DashboardService, ruleChainService: RuleChainService, iotHubApiService: IotHubApiService, converterService: ConverterService, integrationService: IntegrationService, aiDashboardGenerationService: AiDashboardGenerationService, dialogService: DialogService, translate: TranslateService, resourcesService: ResourcesService);
    ngOnInit(): Promise<void>;
    ngOnDestroy(): void;
    selectConnectivity(ct: string): void;
    onTabChanged(index: number): void;
    confirmConnectivity(): void;
    get isFirstWizardStep(): boolean;
    get allProgressDone(): boolean;
    get isLastWizardStep(): boolean;
    get currentWizardStep(): WizardStep | null;
    get nextWizardStepLabel(): string;
    /**
     * Coming back to the progress step checks the package again, e.g. with the configuration changed, so a plan made
     * before is never sent. A check still running is dropped when its result comes.
     */
    private resetPlan;
    previousStep(): void;
    nextStep(): Promise<void>;
    /** True when the step checks the connection and its current values haven't passed the check yet. */
    private needsConnectionCheck;
    connectionCheckOf(ws: WizardStep): ConnectionCheck | undefined;
    /** True when a field of the package's form asks Next to check the connection. */
    private hasCheckConnectionField;
    /** True while Next checks the connection; the form and the buttons wait for it. */
    connectionChecking(ws: WizardStep | undefined): boolean;
    private checkConnection;
    /**
     * The values of the connection fields: the ones the integration template puts into its configuration
     * (host, port, credentials), not e.g. its name. Other fields don't reset the check result.
     */
    private checkedValuesOf;
    private findIntegrationTemplate;
    onStepSelectionChange(event: StepperSelectionEvent): void;
    get primaryEntityAction(): {
        url: string;
        label: string;
    } | null;
    openEntity(url: string): void;
    get canGenerateAiDashboard(): boolean;
    generateDashboardWithAi(): void;
    done(): void;
    cancel(): void;
    get isApplying(): boolean;
    /** A check or an install is running: the stepper header must not leave the step and start a second one. */
    get isBusy(): boolean;
    /**
     * Nothing was changed, so trying again starts from the check: the entities may have changed meanwhile. An update
     * asks to confirm every warning again; an install keeps a conflict choice while the existing entity is the same one,
     * except on the step that failed: the choice may be why it failed, so the user chooses again.
     */
    retry(ws: WizardStep): void;
    goBackToForm(): void;
    onMarkdownReady(container: HTMLElement): void;
    resolveImagePath(path: string): string;
    readonly resolveImagePathFn: (path: string) => string;
    /** escape: applied to each substituted value, e.g. to keep a JSON template valid. */
    resolveVariables(content: string, escape?: (value: string) => string, outputs?: Map<string, EntityStepOutput>): string;
    resolveVariable(key: string, outputs?: Map<string, EntityStepOutput>): string | undefined;
    private platformBaseUrl;
    /**
     * Resolve a JSON template, type-aware. A placeholder that fills an entire JSON string
     * token (e.g. "${mqttCleanSession}") whose form field is BOOLEAN or INTEGER is emitted as
     * a raw JSON boolean/number rather than a quoted string. Authored templates always quote
     * macros so the template file is valid JSON; the recorded form-field type decides the real
     * type at install time. Without this, "cleanSession": "${mqttCleanSession}" parses as the
     * string "false" (truthy) — so an unchecked boolean would be read as true. Placeholders
     * embedded in a larger string (e.g. "v3/${mqttUsername}/...") and STRING/PASSWORD/SELECT
     * fields are left quoted and handled by the regular resolveVariables() pass.
     */
    resolveTemplateJson(raw: string, outputs?: Map<string, EntityStepOutput>): any;
    /**
     * An optional text field left empty is resolved, e.g. no Wi-Fi password for an open network. Any other empty value
     * keeps its placeholder, so a missing value stays visible.
     */
    private isResolved;
    private _resolveMarkdownVariable;
    /**
     * Takes the installed package's form values and the outputs of its entity steps, by alias.
     * withFormValues false: only the entity outputs, e.g. to keep the values the user has just entered.
     */
    private restoreInstallState;
    /** The outputs of the installed package's entity steps, by alias, with the URL review mode opens them at. */
    private installedEntityOutputs;
    private resolveGatewayDockerCompose;
    private startWizard;
    private buildWizardSteps;
    private appendInstallSteps;
    /**
     * Packages write ${<protocol>.host} and ${<protocol>.port} into sketches and templates. Show them
     * in the last form before the host is first used. When the system administrator set the host in
     * Device connectivity, they are read-only. Otherwise the user can correct them — and must, when
     * the host resolved to localhost, which on the device is the device itself.
     */
    private addTransportFields;
    private usesVariable;
    private initFormStep;
    /**
     * Update: the connection the installed version was set up with counts as checked, so an update that changes none
     * of its fields goes to the Update step without checking it again. A changed or new connection field is checked.
     */
    private markStoredConnectionChecked;
    /**
     * Keeps each field with a defaultValueTemplate filled from the other fields until the user edits it.
     * A template with an empty field gives an empty value, so the placeholder shows instead.
     */
    private applyDefaultValueTemplates;
    /** Applies each field's cleanupPattern to its control, so the stored values are the cleaned ones. */
    private cleanFormStep;
    private cleanedFormValues;
    private renderFormTemplate;
    private resolveInitialFieldValue;
    private onStepActivated;
    private showCompletedEntitySteps;
    private markEntityStepSuccess;
    private buildIntegrationOutput;
    private findDeviceProfileByName;
    private findRuleChainByName;
    /** Converters are unique by (tenant, name, type). Match both. */
    private findConverterByNameAndType;
    /** Wire converter references from earlier UPLINK_CONVERTER / DOWNLINK_CONVERTER steps onto the
     *  Integration body. Mutates `body` in place. Does not override values the template already
     *  baked (creators may reference pre-existing converters by id directly in the template). */
    private attachConverterReferences;
    /** Integrations are unique by name within tenant. */
    private findIntegrationByName;
    private findDeviceByName;
    private findDashboardByTitle;
    /**
     * The integration's metadata with the INTEGRATION step's entries added. The entries it has stay, so the packages on
     * one integration keep each other's. An entry that maps a name to itself, as profile.<name>: <name> does when the
     * user kept the default profile name, isn't added, and an earlier value of it is removed: the name is the default again.
     */
    private withStepMetadata;
    /** The metadata entries resolved with the form values the package was installed with, as the text-only update has no forms. */
    private metadataWithInstalledValues;
    /** Update: the form fields the INTEGRATION steps' metadata entries are made of, e.g. ${profileName}. */
    private integrationMetadataFieldKeys;
    private integrationMetadataOf;
    /** The INTEGRATION step's metadata entries, resolved: null for a self-mapping, whose earlier value is removed. */
    private stepMetadataEntries;
    /** Stores the gateway output early, so the custom docker-compose template, if any, resolves ${gateway.token} etc. */
    private setGatewayOutput;
    /**
     * Update: the entity the installed version created for this step. It is found by the id kept in
     * the install state, not by name, so an entity the user renamed is still found. Null when this
     * is not an update, when the installed version had no such step, or when the entity was deleted since.
     * Any other failure to load it is thrown: creating the entity again would duplicate it.
     */
    private findPreviousEntity;
    private loadPreviousEntity;
    private failureMessage;
    /** What the update or install does with the entity of a step, once its progress step has checked it. */
    planOf(ep: EntityStepProgress): EntityStepPlan | undefined;
    /** The warnings and name conflicts the user hasn't confirmed yet. */
    unconfirmedWarnings(ws: WizardStep): number;
    /**
     * True when the banner shows the error: an update's error about the whole request, e.g. its check, as a step's
     * error shows on its row; every install error, as the banner also says that nothing was installed.
     */
    hasPackageError(ws: WizardStep): boolean;
    /**
     * An install never overwrites an existing device or gateway: its credentials are what its firmware uses. The user
     * can use it as it is.
     */
    canOverwriteExisting(ep: EntityStepProgress): boolean;
    /** resolution is the user's choice for an entity whose name is taken. */
    confirmWarning(ep: EntityStepProgress, resolution?: string): void;
    /** What the plan will do with the entity of a row; the same as appliedOutcomeOf says once it succeeded. */
    plannedOutcomeOf(plan: EntityStepPlan): string;
    /**
     * What the request did with the entity of a row, once it succeeded. Review mode has no plan: the row is done.
     * An install names the resolution, as there is nothing older to compare with.
     */
    appliedOutcomeOf(plan: EntityStepPlan | undefined): string;
    /**
     * An entity kept or used as it is counts as not changed, even an integration the server adds the step's
     * metadata entries to; one a name conflict resolves to overwrite counts as updated.
     */
    private outcomeOf;
    /** What happens to the step's entity: on an update the resolution chosen at install, else the one chosen now. */
    private resolutionOf;
    /** Update: saves the entity the user changed, as it is before the update overwrites it, to a JSON file. */
    downloadCurrentEntity(ep: EntityStepProgress): void;
    /** The label of the button that applies the plan: Install or Update. */
    get applyActionKey(): string;
    /**
     * Sends the plan in one request, which the server applies in one transaction together with the installed item, or
     * nothing. The rows run together: the request is one. A success shows row by row, and the request counts as running
     * until the last row shows it, so the dialog can't be closed meanwhile.
     */
    apply(ws: WizardStep): Promise<void>;
    /** The values of the forms, which the install state keeps for the next update. */
    private buildFormState;
    /** The steps the server applies, each with its entity resolved from the template of the version being installed. */
    private buildPackageSteps;
    private buildPackageStep;
    /**
     * The entity of a step resolved from the template of the version being installed, as the server saves it. The server
     * keeps what the entity it overwrites must keep: its id, name, owner and an integration's routing key.
     */
    private buildEntityBody;
    /** A step output from the server, with the URL the wizard opens it at. */
    private withEntityUrl;
    private loadPackageFiles;
    /**
     * A converter step with "default": true takes the converter ThingsBoard creates for a new integration of the method's
     * type (INTEGRATION_TTN: TTN). It becomes the step's template, so it installs and overwrites like a file of the package; an update
     * counts it as changed only when the step switches to or from the default converter (see entityStepChanged).
     */
    private addDefaultConverters;
    /** Update: loads the installed version. Without it, every form and entity of the new version counts as changed. */
    private loadPreviousVersion;
    /**
     * Update: true when the new version changes no form and no entity, only e.g. the instructions, the readme
     * or the images. The installed item then takes the new version without the wizard.
     */
    private isTextOnlyUpdate;
    /**
     * Update: records the new version with every entity kept as it is. When the server can't (e.g. an entity
     * was deleted since), the wizard opens instead, so the user sees what the update does.
     */
    private registerTextOnlyUpdate;
    /**
     * Update: the user doesn't go through the steps again. The update opens Configuration when a form changed,
     * since there may be something new to fill in, and otherwise the Update step. The steps before it count as done.
     */
    private goToUpdateStart;
    /**
     * Update: the step of the installed version that a step of the new one replaces: of the same type, with the same id,
     * or with the same name when either has no id. A step renamed without an id isn't matched: it is a new step.
     */
    private findPreviousStep;
    /** Update: the fields of a form step the installed version's form didn't have; all of them for a new form step. */
    private newFieldKeysOf;
    /**
     * Update: true when the entity is one the installed package owns: it created it, not the user chose to use it as it was.
     * The same rule as the server's: createdEntityIds without usedExistingEntityIds, which an install made before the
     * descriptor kept them has only in its install state.
     */
    private isPackageEntity;
    /** The installed package: the one the wizard updates, or the one review mode shows. */
    private get installedDescriptor();
    /**
     * The key of the step's install state: its id, or else its type and name, so that two steps of an install method
     * never share it. A form without an id keeps its name, which no entity step's type-and-name key equals; a step id
     * equal to a form's name is caught by the duplicate check before the plan is sent, and by the server.
     * The server keys the steps of a request the same way.
     */
    private stateKeyOf;
    /**
     * A key two steps of the install method share (forms included: a form's values are saved under its key too), so one's
     * install state would overwrite the other's; null when none.
     */
    private duplicateStateKey;
    /**
     * The installed package's install state of a step; in an update, under the key of the installed step it replaces.
     * Without the installed version's steps (e.g. it can't be downloaded any more), a step that has gained an id
     * is also looked up as the installed version had it, without the id.
     */
    private storedStateOf;
    private formStepChanged;
    /** Update: true when the new version's files give the entity something else than the installed version's gave it. */
    private entityStepChanged;
    /** Update: the form values the installed version was installed with. */
    private previousFormValues;
    /** A JSON file of a package version, resolved with the given form values; undefined when there is no such file. */
    private resolvePackageFile;
    /**
     * Finds out what the install or update does and what the user has to confirm, before anything changes. An install
     * with nothing to confirm starts at once. choices: on an install's Retry, the conflict choices to keep.
     */
    private planPackage;
    private planEntityStep;
    /**
     * Update: an entity kept as it is whose files refer to an entity the update creates again, e.g. the dashboard of
     * a device deleted since, is overwritten, so that it refers to the new entity and not to the deleted one.
     */
    private overwriteReferencesToCreated;
    /**
     * Update, for packages installed before the server kept checksums: true when the entity differs from what the
     * installed version's template gave it, i.e. someone changed it since. Without that template, e.g. when the
     * installed version failed to load, it counts as changed: the user confirms before it is overwritten.
     */
    private differsFromTemplate;
    /** Update: the whole entity as it is now, which the user can download before the update overwrites it. */
    private loadEntitySnapshot;
    /**
     * Names that refer to earlier steps resolve to the names the plan gives those steps, so a retry checks the same names;
     * ids stay placeholders. On an update the installed entities are used.
     */
    private preCheckTemplates;
    private templateNameOf;
    private preCheckEntity;
    private stepTypeToEntityType;
    private generateUuid;
    private delay;
    static ɵfac: i0.ɵɵFactoryDeclaration<TbDeviceInstallDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TbDeviceInstallDialogComponent, "tb-device-install-dialog", never, {}, {}, never, never, false, never>;
}
export {};
