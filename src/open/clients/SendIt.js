
a/*
Copyright 2020 The Matrix.org Foundation C.I.C.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import {Maturity, Platform, LinkKind, AppleStoreLink, PlayStoreLink, WebsiteLink} from "../types.js";

/**
 * Information on how to deep link to a given matrix client.
 */
export class SendIt {
    get id() { return "senditchat.com"; }

    get platforms() {
        return [
            Platform.Android, Platform.iOS
        ];
    }

    get icon() { return "images/client-icons/element.svg"; }
    get appleAssociatedAppId() {
        return [
            "FCUGZ9JPUA.com.ridgelineintl.sendit",
            "FCUGZ9JPUA.com.ridgelineintl.sendit-development",
        ];
    }
    get name() {return "SendIt"; }
    get description() { return 'SendIt is a secure messaging app that puts privacy first while keeping things simple. Communicate with confidence. Your data\'s secure. Just SendIt.'; }
    get homepage() { return "https://senditchat.com"; }
    get author() { return "Ridgeline Intl."; }
    getMaturity(platform) { return Maturity.Stable; }

    getDeepLink(platform, link) {
        let fragmentPath;
        switch (link.kind) {
            case LinkKind.User:
                fragmentPath = `user/${encodeURIComponent(link.identifier)}`;
                break;
            case LinkKind.Room:
                fragmentPath = `room/${encodeURIComponent(link.identifier)}`;
                break;
            case LinkKind.Group:
                fragmentPath = `group/${encodeURIComponent(link.identifier)}`;
                break;
            case LinkKind.Event:
                fragmentPath = `room/${encodeURIComponent(link.identifier)}/${encodeURIComponent(link.eventId)}`;
                break;
        }

        if ((link.kind === LinkKind.Event || link.kind === LinkKind.Room) && link.servers.length > 0) {
            fragmentPath += '?' + link.servers.map(server => `via=${encodeURIComponent(server)}`).join('&');
        }

        return `https://senditchat.com/${fragmentPath}`
    }

    getLinkInstructions(platform, link) {}
    getCopyString(platform, link) {}
    getInstallLinks(platform) {
        switch (platform) {
            case Platform.iOS: return [new AppleStoreLink('sendit-secure-communications', 'id6745527887')];
            case Platform.Android: return [new PlayStoreLink('com.ridgelineintl.sendit')];
            default: return [new WebsiteLink("https://senditchat.com")];
        }
    }

    canInterceptMatrixToLinks(platform) {
        return platform === Platform.Android;
    }

    getPreferredWebInstance(link) {
        const idx = trustedWebInstances.indexOf(link.webInstances[this.id])
        return idx === -1 ? undefined : trustedWebInstances[idx];
    }
}
