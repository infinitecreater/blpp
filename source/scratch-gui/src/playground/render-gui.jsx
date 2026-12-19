import React from 'react';
import ReactDOM from 'react-dom';
import {compose} from 'redux';
import ScratchBlocks from 'scratch-blocks';

import AppStateHOC from '../lib/app-state-hoc.jsx';
import GUI from '../containers/gui.jsx';
import HashParserHOC from '../lib/hash-parser-hoc.jsx';
import log from '../lib/log.js';
import {vmInitialState as lppVM} from '../reducers/vm';

/*
 * lpp edition: register the lpp extension in the main window (unsandboxed) before
 * the GUI is rendered, so its categories are present in the initial toolbox.
 */
const registerLppExtension = () => {
    const dictionaries = {};
    const translate = options => {
        if (typeof options === 'string') return options;
        if (!options) return '';
        const lang = ((typeof navigator !== 'undefined' && navigator.language) || 'en')
            .toLowerCase().replace('_', '-');
        const dict = dictionaries[lang] || dictionaries[lang.split('-')[0]] || dictionaries.en || {};
        return dict[options.id] || options.default || options.id;
    };
    translate.setup = l10n => Object.assign(dictionaries, l10n);

    let lppExtension = null;
    window.Scratch = {
        vm: lppVM,
        extensions: {
            unsandboxed: true,
            register: extension => {
                lppExtension = extension;
            }
        },
        gui: {getBlockly: () => Promise.resolve(ScratchBlocks)},
        translate
    };

    // The bundle is an IIFE which calls Scratch.extensions.register(...).
    require('../lpp/withL10n.global.js');

    if (lppExtension) {
        const serviceName = lppVM.extensionManager._registerInternalExtension(lppExtension);
        lppVM.extensionManager._loadedExtensions.set(lppExtension.getInfo().id, serviceName);
    }
};

const onClickLogo = () => {
    window.location = 'https://scratch.mit.edu';
};

const handleTelemetryModalCancel = () => {
    log('User canceled telemetry modal');
};

const handleTelemetryModalOptIn = () => {
    log('User opted into telemetry');
};

const handleTelemetryModalOptOut = () => {
    log('User opted out of telemetry');
};

/*
 * Render the GUI playground. This is a separate function because importing anything
 * that instantiates the VM causes unsupported browsers to crash
 * {object} appTarget - the DOM element to render to
 */
export default appTarget => {
    registerLppExtension();

    GUI.setAppElement(appTarget);

    // note that redux's 'compose' function is just being used as a general utility to make
    // the hierarchy of HOC constructor calls clearer here; it has nothing to do with redux's
    // ability to compose reducers.
    const WrappedGui = compose(
        AppStateHOC,
        HashParserHOC
    )(GUI);

    // TODO a hack for testing the backpack, allow backpack host to be set by url param
    const backpackHostMatches = window.location.href.match(/[?&]backpack_host=([^&]*)&?/);
    const backpackHost = backpackHostMatches ? backpackHostMatches[1] : null;

    const scratchDesktopMatches = window.location.href.match(/[?&]isScratchDesktop=([^&]+)/);
    let simulateScratchDesktop;
    if (scratchDesktopMatches) {
        try {
            // parse 'true' into `true`, 'false' into `false`, etc.
            simulateScratchDesktop = JSON.parse(scratchDesktopMatches[1]);
        } catch {
            // it's not JSON so just use the string
            // note that a typo like "falsy" will be treated as true
            simulateScratchDesktop = scratchDesktopMatches[1];
        }
    }

    if (process.env.NODE_ENV === 'production' && typeof window === 'object') {
        // Warn before navigating away
        window.onbeforeunload = () => true;
    }

    ReactDOM.render(
        // important: this is checking whether `simulateScratchDesktop` is truthy, not just defined!
        simulateScratchDesktop ?
            <WrappedGui
                canEditTitle
                isScratchDesktop
                showTelemetryModal
                canSave={false}
                onTelemetryModalCancel={handleTelemetryModalCancel}
                onTelemetryModalOptIn={handleTelemetryModalOptIn}
                onTelemetryModalOptOut={handleTelemetryModalOptOut}
            /> :
            <WrappedGui
                canEditTitle
                backpackVisible
                showComingSoon
                backpackHost={backpackHost}
                canSave={false}
                onClickLogo={onClickLogo}
            />,
        appTarget);
};
