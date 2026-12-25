type Sample = number;
type Volts = number;
type Pixels = number;
type Color = number;
type ScreenPos = number;
type SamplesPerPixel = number;
type EDataType = "ANA" | "DIG";
type EPhysicalChannel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
type EMarkerIndex = 0 | 1;
type EDialogType = 0 | 1 | 2;
type EBinFileMode = 0 | 1 | 2;
type EGraphicExType = 0;
type TValue = string | number | boolean;
declare const EViewCoordsSystemType: {
  readonly Rectangular: 0;
  readonly Polar: 1;
  readonly Bar: 2;
};
type EViewCoordsSystemType = (typeof EViewCoordsSystemType)[keyof typeof EViewCoordsSystemType];
interface IHtmlReport {}
interface IConfigurationDialog {}
interface IConfigTemplate {}
interface IDialog {}
interface IRectangularView {}
interface IPolarView {}
interface IBarView {}
interface IGraphicStandard {}
interface IGraphicColored {}
interface IGraphicArea {}
interface IImage {}
interface IFileVariablesData {}
interface IBinFile {}
interface ITypesNamesEnumerator {}
interface ITypeData {}
interface NativeStream {}

declare const Host: {
  /** Shows a short line in the status bar. */
  SetStatusText(strText: string): void;

  /** Writes the words into the text report. */
  ReportOut(strText: string): void;
  ReportOut(level: number, strText: string): void;

  /** Shows a progress bar with a caption and a step count. */
  ShowProgress(strText: string, nTotalSteps: number): void;

  /** Hides the progress bar. */
  HideProgress(): void;

  /** Moves the progress bar to a step. */
  SetProgress(position: number): void;

  /** Brings the report or the oscillogram forward. */
  ShowReport(show?: boolean): void;

  /** Opens an HTML report from a file or from HTML text. */
  CreateHTMLReport(strNameSource: string, passedParam?: string): IHtmlReport;

  /** Opens a dialog from an HTML string. */
  CreateHtmlDialog(html: string, param: unknown): boolean;

  /** Reads whether the oscillogram is analog or digital. */
  readonly DataType: EDataType;

  /** Reads the channel count. */
  readonly Channels: number;

  /** Reads how many samples the oscillogram takes each second. */
  readonly Frequency: number;

  /** Reads how many samples the script can see. */
  readonly NumberOfSamples: Sample;

  /** Reads the first sample of the selection. */
  readonly SelBegin: Sample;

  /** Reads the sample where the selection ends. */
  readonly SelEnd: Sample;

  /** Reads the directory of the current script, with a trailing backslash. */
  readonly CurPath: string;

  /** Reads the oscillogram file name without its extension. */
  readonly CurFileName: string;

  /** Reads the program version as a number. */
  readonly Version: number;

  /** Moves the sample origin used by later reads. */
  SetRelativePos(offsetType: number, vPos: number): number;

  /** Reads the name of one channel. */
  GetChannelName(channel: EPhysicalChannel): string;

  /** Reads whether the channel turns the signal upside down. */
  HasChannelInversion(channel: EPhysicalChannel): boolean;

  /** Reads the nominal input range of a channel, in volts. */
  GetFullScale(channel: EPhysicalChannel): Volts;

  /** Reads one setting of a channel. */
  GetChannelParam(channel: EPhysicalChannel, strParamName: "Visible" | "Inversion" | "Average"): boolean;
  GetChannelParam(channel: EPhysicalChannel, strParamName: "Color"): Color;
  GetChannelParam(channel: EPhysicalChannel, strParamName: "VDiv" | "VOffs"): Volts;
  GetChannelParam(channel: EPhysicalChannel, strParamName: "Offs" | "SOffs"): Pixels;
  GetChannelParam(channel: EPhysicalChannel, strParamName: string): boolean | number;

  /** Writes one setting of a channel. */
  SetChannelParam(channel: EPhysicalChannel, strParamName: "Visible" | "Inversion" | "Average", vParam: boolean): boolean;
  SetChannelParam(channel: EPhysicalChannel, strParamName: "Color", vParam: Color): boolean;
  SetChannelParam(channel: EPhysicalChannel, strParamName: "VDiv" | "VOffs", vParam: Volts): boolean;
  SetChannelParam(channel: EPhysicalChannel, strParamName: "Offs" | "SOffs", vParam: Pixels): boolean;
  SetChannelParam(channel: EPhysicalChannel, strParamName: "Activate", vParam: 0 | 1): boolean;
  SetChannelParam(channel: EPhysicalChannel, strParamName: string, vParam: boolean | number): boolean;

  /** Reads the voltage of one sample. */
  ValueAt(channel: EPhysicalChannel, position: Sample): Volts;

  /** Reads the average voltage around one sample. */
  AveValueAt(channel: number, position: number, nPoints: number): number;

  /** Reads the lowest or highest voltage on a stretch of samples. */
  GetMinMax(channel: number, position: number, length: number, aveDepth: number, isMin: boolean): number;

  /** Searches for a crossing of a voltage and returns its sample index. */
  SynchBy(channel: number, frontType: number, level: number, fromPos: number, samples: number): number;

  /** Searches for a crossing and ignores changes smaller than a raw step. */
  SynchByEx(channel: number, frontType: number, level: number, fromPos: number, samples: number, dT: number, dV: number): number;

  /** Searches for a crossing and ignores changes smaller than a voltage. */
  FindFront(channel: number, frontType: number, level: number, fromPos: number, cSamples: number, dT: number, dV: number): number;

  /** Searches for a peak and returns its sample index. */
  FindPeak(channel: number, fromPos: number, cSamples: number, MinDelta: number, AveDepth: number, Mid: boolean | number): number;

  /** Searches digital channels for a bit pattern and returns the sample index. */
  FindBitCondition(maskType: number, fromPos: Sample, cSamples: Sample): Sample | -1;

  /** A number reads the last search, and the text error reads the last failed dialog. */
  GetExtraResult(index?: number): number;
  GetExtraResult(key: string): string | undefined;

  /** Reads where marker A or B stands. */
  GetTMarkerPos(marker: EMarkerIndex): Sample;

  /** Moves marker A or B to a sample. */
  SetTMarkerPos(marker: EMarkerIndex, position: Sample): void;

  /** Reads whether marker A or B is on. */
  GetTMarkerStatus(iMarkIndex: number): number;

  /** Adds a bookmark at a sample. */
  SetMarker(position: Sample, strComment: string): boolean;

  /** Adds a marker between two voltages on one channel. */
  SetVMarker(channel: EPhysicalChannel, dMinValue: Volts, dMaxValue: Volts, strComment: string): void;

  /** Creates a named store of settings and its dialog. */
  CreateConfigure(strName: string): IConfigurationDialog & IConfigTemplate;

  /** Builds a dialog from a text template. */
  CreateDialog(strTemplate: string, uType?: EDialogType, callback?: (...args: unknown[]) => void): IDialog | number | null;

  /** Opens a chart window with ordinary axes. */
  CreateGraphicView(strName: string): IRectangularView;

  /** Opens a chart window with the given axes. */
  CreateGraphicViewEx(strName: string, coordsSystemType: typeof EViewCoordsSystemType.Rectangular): IRectangularView;
  CreateGraphicViewEx(strName: string, coordsSystemType: typeof EViewCoordsSystemType.Polar): IPolarView;
  CreateGraphicViewEx(strName: string, coordsSystemType: typeof EViewCoordsSystemType.Bar): IBarView;
  CreateGraphicViewEx(strName: string, coordsSystemType: EViewCoordsSystemType): IRectangularView | IPolarView | IBarView;

  /** Adds a line chart in the given color. */
  CreateGraphic(strName: string, strYname: string, vColor: Color): IGraphicStandard;

  /** Adds a chart whose points can each have a color. */
  CreateColoredGraphic(strName: string, strYname: string, vColor: Color): IGraphicColored;

  /** Adds rectangular zones on a chart. */
  CreateGraphicEx(strName: string, strYname: string, type: EGraphicExType): IGraphicArea;

  /** Loads a picture from a file. */
  LoadImage(strFileName: string, itemSize?: Pixels, clrTransp?: Color): IImage | null;

  /** Creates a font for a dialog. */
  CreateFont(strFaceName: string, size: number, weight: number, bItalic: boolean): unknown;

  /** Reads where the left edge of the oscillogram view is. */
  GetScreenPos(): ScreenPos;

  /** Scrolls the oscillogram so the given sample is at the left of the screen. */
  SetScreenPos(iPos: ScreenPos): void;

  /** Reads the width of the oscillogram view in pixels. */
  GetScreenWidth(): Pixels;

  /** Reads the horizontal zoom of the oscillogram. */
  GetCurZoom(): SamplesPerPixel;

  /** Sets the horizontal zoom of the oscillogram. */
  SetCurZoom(iZoom: SamplesPerPixel): void;

  /** Reads the size of one grid cell in pixels. */
  GetScaleDots(): Pixels;

  /** Draws the oscillogram again. */
  RedrawScreen(bUseTransform: boolean): void;

  /** Reads the variables stored with the oscillogram. */
  GetFileVD(): IFileVariablesData;

  /** Reads the oscillogram description for one language. */
  GetDescription(langId: number): string;

  /** Stores the oscillogram description for one language. */
  SetDescription(langId: number, text: string): boolean;

  /** Opens a binary file. */
  CreateBinFile(path: string, mode: EBinFileMode): IBinFile | null;

  /** Reads which language the program is using. */
  GetCurLanguage(): number;

  /** Reads the names of the variable types. */
  GetVarTypes(): ITypesNamesEnumerator;

  /** Reads one named type. */
  GetTypeData(strTypeName: string): ITypeData | null;

  /** Rewrites a formula for the current language. */
  AdaptFormula(strSrcFormula: string): string;

  /** Reads a saved setting, or the default when the name is missing. */
  GetRegValue<T extends TValue>(strSectionName: string, strValueName: string, vDefValue: T): T;

  /** Saves a setting under a section and a name. */
  SetRegValue(strSectionName: string, strValueName: string, vValue: TValue): boolean;

  /** Opens a stream of samples. */
  CreateStream(index: number, output: boolean | number): NativeStream;

  /** Runs another script file. */
  ExecScript(strScriptFile: string, params?: unknown): boolean;

  /** Loads a named object from a library beside the script. */
  CreateLibObj(strLibName: string, iVer: number | string, strObjName: string): unknown;

  /** Registers a function for the idle timer. */
  SetEvent(strEventName: "Stop" | "IdleTimeout" | (string & {}), handler: () => void): boolean;

  /** Sets how often the idle function runs, in milliseconds. */
  SetIdleTimeout(ms: number): boolean;

  /** Reports whether the script is still allowed to run. */
  CanContinue(): boolean;

  /** Returns an object with the same calls as Host. */
  GetHostCtrl(): unknown;

  /** Returns the object an HTML dialog shares with the script. */
  GetContext(): unknown;
};
