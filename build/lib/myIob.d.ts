import type { myTreeData } from './myTypes.js';
type ReadValFunction<Type extends ioBroker.StateValue = ioBroker.StateValue, Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = (val: Type, adapter: Adapter, device: Device, channel: Device, id: string) => ioBroker.StateValue | Promise<ioBroker.StateValue>;
export type WriteValFunction<Type extends ioBroker.StateValue = ioBroker.StateValue, Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = (val: Type, id: string, device: Device, adapter: Adapter) => unknown;
type ConditionToCreateStateFunction<Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = (objDevice: Device, objChannel: Device, adapter: Adapter) => boolean;
export type myTreeDefinition<Type extends ioBroker.StateValue = ioBroker.StateValue, Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = myTreeState<Type, Device, Adapter> | myTreeObject<Type, Device, Adapter> | myTreeArray<Type, Device, Adapter>;
export type unitDefinition<Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = string | ((objDevice: Device, objChannel: Device, adapter: Adapter) => string);
/** required state, channel or array: true or false, or a function of device, channel and adapter that returns true or false. Required items can not be blacklisted. */
export type requiredDefinition<Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = boolean | ((objDevice: Device, objChannel: Device, adapter: Adapter) => boolean);
export interface myTreeState<Type extends ioBroker.StateValue = ioBroker.StateValue, Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> {
    id?: string;
    iobType: ioBroker.CommonType;
    name?: string;
    role?: string;
    read?: boolean;
    write?: boolean;
    unit?: unitDefinition<Device, Adapter>;
    min?: number;
    max?: number;
    step?: number;
    states?: Record<string, string> | string[] | string;
    expert?: true;
    icon?: string;
    def?: ioBroker.StateValue;
    desc?: string;
    readVal?: ReadValFunction<Type, Device, Adapter>;
    writeVal?: WriteValFunction<Type, Device, Adapter>;
    valFromProperty?: string;
    statesFromProperty?(objDevice: myTreeData, objChannel: myTreeData, adapter: ioBroker.Adapter | ioBroker.myAdapter): Record<string, string> | string[] | string;
    conditionToCreateState?: ConditionToCreateStateFunction<Device, Adapter>;
    subscribeMe?: true;
    required?: requiredDefinition<Device, Adapter>;
    updateTs?: true;
}
export type nameDefinition<Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = string | ((objDevice: Device, objChannel: Device, adapter: Adapter) => string | ioBroker.Translated);
export interface myTreeObject<Type extends ioBroker.StateValue = ioBroker.StateValue, Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> {
    idChannel?: string;
    name?: nameDefinition<Device, Adapter>;
    icon?: string;
    object: {
        [key: string]: myTreeDefinition<Type, Device, Adapter>;
    };
    required?: requiredDefinition<Device, Adapter>;
    conditionToCreateState?: ConditionToCreateStateFunction<Device, Adapter>;
}
export type arrayChannelIdFromPropertyFunction<Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> = (objDevice: Device, objChannel: Device, i: number, adapter: Adapter) => string | undefined;
export interface myTreeArray<Type extends ioBroker.StateValue = ioBroker.StateValue, Device extends myTreeData = myTreeData, Adapter extends ioBroker.Adapter | ioBroker.myAdapter = ioBroker.Adapter | ioBroker.myAdapter> {
    idChannel?: string;
    name?: string;
    icon?: string;
    arrayChannelIdPrefix?: string;
    arrayChannelIdZeroPad?: number;
    arrayChannelIdFromProperty?: arrayChannelIdFromPropertyFunction<Device, Adapter>;
    arrayChannelNamePrefix?: string;
    arrayChannelNameFromProperty?(objDevice: myTreeData, objChannel: myTreeData, i: number, adapter: ioBroker.Adapter | ioBroker.myAdapter): string | ioBroker.Translated;
    arrayStartNumber?: number;
    array: {
        [key: string]: myTreeDefinition<Type, Device, Adapter>;
    };
    required?: requiredDefinition<Device, Adapter>;
    conditionToCreateState?: ConditionToCreateStateFunction<Device, Adapter>;
}
/** Optional parameters of createOrUpdateDevice() */
export interface DeviceOptions {
    /** full id or id relative to the adapter namespace of the state that holds the online status */
    onlineId?: string;
    /** full id or id relative to the adapter namespace of the state that holds the error status */
    errorId?: string;
    icon?: string;
    /** true on adapter start: update an existing device if its common properties differ */
    updateObject?: boolean;
    /** false to skip the changed properties in the debug log */
    logChanges?: boolean;
    native?: Record<string, any>;
}
/** Optional parameters of createOrUpdateStates() */
export interface StatesSyncOptions {
    /** whitelist or blacklist entries with full ids of states and channels */
    blacklistFilter?: {
        id: string;
    }[];
    /** true if blacklistFilter is a whitelist */
    isWhiteList?: boolean;
    /** name of the device used in log messages */
    logDeviceName?: string;
    /** true on adapter start: update existing states and channels */
    updateObject?: boolean;
}
export declare class myIob {
    private adapter;
    private log;
    utils: typeof import("@iobroker/adapter-core");
    private statesUsingValAsLastChanged;
    private subscribedStates;
    statesWithWriteFunction: {
        [key: string]: WriteValFunction;
    };
    constructor(adapter: ioBroker.Adapter, utils: typeof import("@iobroker/adapter-core"), statesUsingValAsLastChanged?: string[]);
    /**
     * create or update a device object, update will only be done on adapter start
     *
     * @param id full id of the device
     * @param name name of the device, undefined keeps the stored name on update
     * @param options optional parameters, see DeviceOptions
     */
    createOrUpdateDevice(id: string, name: string | ioBroker.Translated | undefined, options?: DeviceOptions): Promise<void>;
    /**
     * translate a name if a translation exists for it, otherwise return the name unchanged
     *
     * @param name
     * @returns
     */
    private translateName;
    /**
     * create a device or channel object, or on adapter start (updateObject) update its common properties if they differ
     *
     * @param options
     */
    private createOrUpdateObject;
    /**
     * create or update a channel object, update will only be done on adapter start
     *
     * @param id
     * @param name
     * @param icon
     * @param updateObject
     * @param native
     */
    createOrUpdateChannel(id: string, name: string | ioBroker.Translated | undefined, icon?: string | undefined, updateObject?: boolean, native?: Record<string, any>): Promise<void>;
    /**
     * true if the state, channel or array is required. A required function is called with the device, the channel and the adapter.
     *
     * @param required the `required` value of the tree definition
     * @param objDevice the device data
     * @param objChannel the channel data
     */
    private isRequired;
    /**
     * create or update the states of a tree definition, recursive over channels and array items
     *
     * @param idChannel full id of the channel
     * @param treeDefinition tree definition of the channel
     * @param partialData data to process, may contain only a part of the properties
     * @param fullData full data of the object, used for conditions, units and log messages
     * @param options optional parameters, see StatesSyncOptions
     * @returns true if the value of at least one state changed
     */
    createOrUpdateStates(idChannel: string, treeDefinition: {
        [key: string]: myTreeDefinition<any, any, ioBroker.myAdapter>;
    }, partialData: myTreeData, fullData: myTreeData, options?: StatesSyncOptions): Promise<boolean>;
    /**
     * Checks whether a whitelist entry equals the given channel id or lies below it.
     * The check is delimiter-aware, so 'radio_table.x' does not match the channel 'radio'.
     *
     * @param blacklistFilter list of whitelist/blacklist entries
     * @param channelId full id of the channel (without trailing delimiter)
     */
    private hasWhitelistEntryAtOrBelow;
    /**
     * Decides whether an id passes the whitelist or blacklist filter.
     * isChannelOnWhitelist is only set for whitelists, so checking it first keeps the previous behaviour.
     *
     * @param blacklistFilter list of whitelist/blacklist entries
     * @param isWhiteList true for a whitelist, false for a blacklist
     * @param id full id of the state or channel (without trailing delimiter)
     * @param isChannelOnWhitelist true if a parent channel is allowed as a whole
     * @param matchChildren true for channels and array items: entries below the id count as well
     * @returns true if the id is allowed
     */
    private isAllowedByFilter;
    /**
     * Processes all keys of one tree level (a channel or an array item).
     *
     * @param level values of this level
     * @param ctx values shared by the whole recursion
     * @returns true if the value of at least one state changed
     */
    private _createOrUpdateStates;
    /**
     * Creates, updates or deletes one state and writes its value.
     *
     * @param key key of the state in the tree definition
     * @param valKey key of the value in the data (differs from key with valFromProperty)
     * @param treeDef tree definition of the state
     * @param level values of the current tree level
     * @param ctx values shared by the whole recursion
     * @returns true if the value of this state changed
     */
    private processState;
    /**
     * Creates or updates a channel of type object and processes its tree definition.
     *
     * @param key key of the channel in the tree definition
     * @param treeDef tree definition of the key
     * @param level values of the current tree level
     * @param ctx values shared by the whole recursion
     * @returns true if the value of a state in this channel changed
     */
    private processObjectChannel;
    /**
     * Creates or updates a channel of type array and processes each array item.
     *
     * @param key key of the array in the tree definition
     * @param treeDef tree definition of the key
     * @param level values of the current tree level
     * @param ctx values shared by the whole recursion
     * @returns true if the value of a state in one of the array items changed
     */
    private processArrayChannel;
    /**
     * delete an object if it exists
     *
     * @param id full id of the object
     * @param recursive also delete child objects
     * @returns true if the object existed and was deleted
     */
    private deleteObjectIfExists;
    /**
     * true if a state, channel or array may be created. Without a conditionToCreateState the condition counts as met.
     *
     * @param treeDef tree definition with an optional conditionToCreateState
     * @param treeDef.conditionToCreateState optional condition, counts as met if missing
     * @param fullData full data of the device
     * @param channelData data of the channel
     */
    private isConditionMet;
    /**
     * Deletes an object if it exists and logs the reason. Used for objects that are not allowed.
     *
     * @param ctx values shared by the whole recursion, used for the log message
     * @param objectType 'state' or 'channel', used in the log message
     * @param id full id of the object
     * @param recursive also delete child objects
     * @param reason reason for the log message
     */
    private deleteObjectWithLog;
    /**
     * true if a child channel or array item is allowed as a whole, because its parent is allowed or it is on the whitelist
     *
     * @param isChannelOnWhitelist true if the parent channel is allowed as a whole
     * @param isWhiteList true if blacklistFilter is a whitelist
     * @param blacklistFilter whitelist or blacklist entries
     * @param childId full id of the child without trailing delimiter
     */
    private isChildOnWhitelist;
    private getCommonForState;
    private assignPredefinedRoles;
    /**
     * check if state exists before setting value
     *
     * @param id
     * @param val
     * @param adapter
     * @param onlyChanges
     */
    setStateExists(id: string, val: any, adapter: ioBroker.Adapter, onlyChanges?: boolean): Promise<void>;
    /**
     * Id without last part
     *
     * @param id
     * @returns
     */
    getIdWithoutLastPart(id: string): string;
    /**
     * last part of id
     *
     * @param id
     * @returns
     */
    getIdLastPart(id: string): string;
    /**
     * Compare common properties of device
     *
     * @param objCommon
     * @param myCommon
     * @returns
     */
    private isDeviceCommonEqual;
    /**
     * Compare common properties of channel
     *
     * @param objCommon
     * @param myCommon
     * @returns
     */
    private isChannelCommonEqual;
    /**
     * Compare common properties of state
     *
     * @param objCommon
     * @param myCommon
     * @returns
     */
    private isStateCommonEqual;
    /**
     * Compare two objects and return properties that are different
     *
     * @param object
     * @param base
     * @param adapter
     * @param allowedKeys
     * @param prefix
     * @returns
     */
    deepDiffBetweenObjects: (object: any, base: any, adapter: ioBroker.Adapter, allowedKeys?: any, prefix?: string) => any;
    /**
     * Checks the translations of all names in the given tree definitions.
     *
     * @param obj root object of the tree definitions (e.g. the tree module of the adapter)
     * @param logSuffix optional suffix for the log messages
     */
    findMissingTranslation(obj: object, logSuffix?: string | undefined): void;
    /**
     * generate a list with all defined names, that can be used for translation
     *
     * @param tree
     * @param i18n
     */
    private tree2Translation;
    private getTreeNameOrKey;
    hasKey<T extends object>(obj: T, key: PropertyKey | undefined): key is keyof T;
}
export {};
