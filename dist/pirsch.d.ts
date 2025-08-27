import { AnalyticsInstance } from "analytics";
import { PirschIdentificationCodeClientConfig } from "pirsch-sdk";
type IPluginProps = {
    instance: AnalyticsInstance;
    config: PirschIdentificationCodeClientConfig;
};
interface IProps {
    payload: IPayload;
}
type IPayload = {
    event: string;
    properties: {
        readonly [propName: string]: string;
    };
};
export default function pirschPlugin(pluginConfig: PirschIdentificationCodeClientConfig): {
    name: string;
    config: {
        identificationCode: string;
        hostname?: string;
        baseUrl?: string;
        timeout?: number;
    };
    initialize: ({ config }: IPluginProps) => void;
    loaded: () => boolean;
    page: () => void;
    track: ({ payload }: IProps) => void;
};
export {};
