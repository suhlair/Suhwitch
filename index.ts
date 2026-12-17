/*
 * SuhSwitch: Discord Multi Account Manager, a plugin for Vencord
 * Copyright (c) 2026 suhlair
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import definePlugin, { OptionType } from "@utils/types";

const settings = definePluginSettings({
    maxAccounts: {
        type: OptionType.NUMBER,
        description: "How many accounts the account switcher keeps (Discord's default is 5)",
        default: 20,
    },
});

export default definePlugin({
    name: "SuhSwitch",
    description: "Raises the account switcher's 5-account limit",
    authors: [{ name: "suhlair", id: 0n }],
    settings,
    enabledByDefault: true,

    getMax() {
        // unset/invalid setting falls back to 20, never to Discord's 5
        const n = Math.floor(Number(settings.store.maxAccounts));
        return n >= 5 ? n : 20;
    },

    patches: [
        {
            // Discord trims the saved account list to 5 (and deletes the extra tokens) on every login.
            find: 'displayName="MultiAccountStore"',
            replacement: {
                match: /\.length>5&&(\i)\.splice\(5\)/,
                replace: ".length>$self.getMax()&&$1.splice($self.getMax())",
            },
        },
        {
            // The Manage Accounts popup has its own hardcoded 5 on the "Add an account" button.
            find: "maxNumAccounts:5",
            replacement: [
                { match: /(\i)\.length>=5\?/, replace: "$1.length>=$self.getMax()?" },
                { match: /(\i)\.length<5&&/, replace: "$1.length<$self.getMax()&&" },
                { match: /maxNumAccounts:5/, replace: "maxNumAccounts:$self.getMax()" },
            ],
        },
    ],
});
