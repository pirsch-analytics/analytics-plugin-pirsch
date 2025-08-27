import { AnalyticsInstance } from "analytics";
import { PirschIdentificationCodeClientConfig } from "pirsch-sdk";
import { Pirsch as PirschWeb, PirschWebClient } from "pirsch-sdk/web";

type IPluginProps = {
    instance: AnalyticsInstance
    config: PirschIdentificationCodeClientConfig
}

interface IProps {
    payload: IPayload
}

type IPayload = {
    event: string
    properties: {
        readonly [propName: string]: string;
    }
}

export default function pirschPlugin(pluginConfig: PirschIdentificationCodeClientConfig) {
    let pirsch: PirschWebClient | null = null;

    return {
        name: "pirsch-analytics",
        config: {
            ...pluginConfig
        },
        initialize: ({ config }: IPluginProps) => {
            pirsch = new PirschWeb(config);
        },
        loaded: () => {
            return Boolean(pirsch);
        },
        page: () => {
            if (!pirsch) {
                return;
            }

            pirsch.hit();
        },
        track: ({ payload }: IProps) => {
            if (!pirsch) {
                return;
            }

            const { event, properties } = payload;
            pirsch.event(event, 0, properties);
        }
    }
}
