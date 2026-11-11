import type {PortalCurrency} from "../../../../../core/api/portal/public/portal/portal.dto";

/** Who the services site is about: every listed provider company on the portal apex, one company on its own site. */
export type ServicesConfigMode = "platform" | "tenant";

/** `GET /api/marketplace/servicesConfig`: what the public services pages need before their first request. */
export type ServicesConfigResponse = {
    data: {
        mode: ServicesConfigMode;
        /** Only the Stripe publishable key; the secret key stays on the server. */
        stripePublishableKey?: string;
        /** The marketplace currency of the site's company: the default of a task request posted here. */
        currency?: PortalCurrency;
    };
};
