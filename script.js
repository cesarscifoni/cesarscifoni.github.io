(() => {
    'use strict';

    // ==================== 1. OFFICIAL SERVICE & CLOUD SVG LOGOS (100% INLINE / ZERO CORS) ====================
    const SVG_ICONS = {
        // 1) Official Amazon Web Services (AWS) logo (White wordmark + AWS #FF9900 smile arrow)
        aws: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-12 -56 280 265"><path fill="#FFFFFF" d="M72.392 55.438c0 3.137.34 5.68.933 7.545a45.4 45.4 0 0 0 2.712 6.103c.424.678.593 1.356.593 1.95c0 .847-.508 1.695-1.61 2.543l-5.34 3.56c-.763.509-1.526.763-2.205.763c-.847 0-1.695-.424-2.543-1.187a26 26 0 0 1-3.051-3.984c-.848-1.44-1.696-3.052-2.628-5.001q-9.919 11.697-24.922 11.698c-7.12 0-12.8-2.035-16.954-6.103c-4.153-4.07-6.272-9.495-6.272-16.276c0-7.205 2.543-13.054 7.714-17.462c5.17-4.408 12.037-6.612 20.768-6.612c2.882 0 5.849.254 8.985.678c3.137.424 6.358 1.102 9.749 1.865V29.33c0-6.443-1.357-10.935-3.985-13.563c-2.712-2.628-7.29-3.9-13.817-3.9c-2.967 0-6.018.34-9.155 1.103s-6.188 1.695-9.155 2.882c-1.356.593-2.373.932-2.967 1.102s-1.017.254-1.356.254c-1.187 0-1.78-.848-1.78-2.628v-4.154c0-1.356.17-2.373.593-2.966c.424-.594 1.187-1.187 2.374-1.78q4.45-2.29 10.68-3.815C33.908.763 38.316.255 42.978.255c10.088 0 17.463 2.288 22.21 6.866c4.662 4.577 7.036 11.528 7.036 20.853v27.464zM37.976 68.323c2.798 0 5.68-.508 8.731-1.526c3.052-1.017 5.765-2.882 8.053-5.425c1.357-1.61 2.374-3.39 2.882-5.425c.509-2.034.848-4.493.848-7.375v-3.56a71 71 0 0 0-7.799-1.441a64 64 0 0 0-7.968-.509c-5.68 0-9.833 1.102-12.63 3.391s-4.154 5.51-4.154 9.748c0 3.984 1.017 6.951 3.136 8.986c2.035 2.119 5.002 3.136 8.901 3.136m68.069 9.155c-1.526 0-2.543-.254-3.221-.848c-.678-.508-1.272-1.695-1.78-3.305L81.124 7.799c-.51-1.696-.764-2.798-.764-3.391c0-1.356.678-2.12 2.035-2.12h8.307c1.61 0 2.713.255 3.306.848c.678.509 1.187 1.696 1.695 3.306l14.241 56.117l13.224-56.117c.424-1.695.933-2.797 1.61-3.306c.679-.508 1.866-.847 3.392-.847h6.781c1.61 0 2.713.254 3.39.847c.679.509 1.272 1.696 1.611 3.306l13.394 56.795L168.01 6.442c.508-1.695 1.102-2.797 1.695-3.306c.678-.508 1.78-.847 3.306-.847h7.883c1.357 0 2.12.678 2.12 2.119c0 .424-.085.848-.17 1.356s-.254 1.187-.593 2.12l-20.43 65.525q-.762 2.544-1.78 3.306c-.678.509-1.78.848-3.22.848h-7.29c-1.611 0-2.713-.254-3.392-.848c-.678-.593-1.271-1.695-1.61-3.39l-13.14-54.676l-13.054 54.59c-.423 1.696-.932 2.798-1.61 3.391c-.678.594-1.865.848-3.39.848zm108.927 2.289c-4.408 0-8.816-.509-13.054-1.526c-4.239-1.017-7.544-2.12-9.748-3.39c-1.357-.764-2.29-1.611-2.628-2.374a6 6 0 0 1-.509-2.374V65.78c0-1.78.678-2.628 1.95-2.628a4.8 4.8 0 0 1 1.526.255c.508.17 1.271.508 2.119.847a46 46 0 0 0 9.324 2.967a51 51 0 0 0 10.088 1.017c5.34 0 9.494-.932 12.376-2.797s4.408-4.577 4.408-8.053c0-2.373-.763-4.323-2.289-5.934s-4.408-3.051-8.561-4.408l-12.292-3.814c-6.188-1.95-10.765-4.832-13.563-8.647c-2.797-3.73-4.238-7.883-4.238-12.291q0-5.34 2.289-9.41c1.525-2.712 3.56-5.085 6.103-6.95c2.543-1.95 5.425-3.391 8.816-4.408c3.39-1.017 6.95-1.441 10.68-1.441c1.865 0 3.815.085 5.68.339c1.95.254 3.73.593 5.51.932c1.695.424 3.306.848 4.832 1.357q2.288.762 3.56 1.525c1.187.679 2.034 1.357 2.543 2.12q.763 1.017.763 2.797v3.984c0 1.78-.678 2.713-1.95 2.713c-.678 0-1.78-.34-3.22-1.018q-7.25-3.306-16.276-3.306c-4.832 0-8.647.763-11.275 2.374c-2.627 1.61-3.984 4.069-3.984 7.544c0 2.374.848 4.408 2.543 6.019s4.832 3.221 9.325 4.662l12.037 3.815c6.103 1.95 10.511 4.662 13.139 8.137s3.9 7.46 3.9 11.868c0 3.645-.764 6.951-2.205 9.833c-1.525 2.882-3.56 5.425-6.188 7.46c-2.628 2.119-5.764 3.645-9.409 4.747c-3.815 1.187-7.799 1.78-12.122 1.78"/><path fill="#FF9900" d="M230.993 120.964c-27.888 20.599-68.408 31.534-103.247 31.534c-48.827 0-92.821-18.056-126.05-48.064c-2.628-2.373-.255-5.594 2.881-3.73c35.942 20.854 80.276 33.484 126.136 33.484c30.94 0 64.932-6.442 96.212-19.666c4.662-2.12 8.646 3.052 4.068 6.442m11.614-13.224c-3.56-4.577-23.566-2.204-32.636-1.102c-2.713.34-3.137-2.034-.678-3.814c15.936-11.19 42.13-7.968 45.181-4.239c3.052 3.815-.848 30.008-15.767 42.554c-2.288 1.95-4.492.933-3.475-1.61c3.39-8.393 10.935-27.296 7.375-31.789"/></svg>`,

        // 2) Official Microsoft Azure logo
        azure: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-6 -6 140 140"><defs><linearGradient id="azGradA" x1="60.919" y1="9.602" x2="18.667" y2="134.423" gradientUnits="userSpaceOnUse"><stop stop-color="#1A66B8"/><stop offset="1" stop-color="#0E84E4"/></linearGradient><linearGradient id="azGradB" x1="74.117" y1="67.772" x2="64.344" y2="71.076" gradientUnits="userSpaceOnUse"><stop stop-opacity=".3"/><stop offset=".071" stop-opacity=".2"/><stop offset=".321" stop-opacity=".1"/><stop offset=".623" stop-opacity=".05"/><stop offset="1" stop-opacity="0"/></linearGradient><linearGradient id="azGradC" x1="68.742" y1="5.961" x2="115.122" y2="129.525" gradientUnits="userSpaceOnUse"><stop stop-color="#50D9FF"/><stop offset="1" stop-color="#2892DF"/></linearGradient></defs><path d="M46.09.002h40.685L44.541 125.137a6.485 6.485 0 01-6.146 4.413H6.733a6.482 6.482 0 01-5.262-2.699 6.474 6.474 0 01-.876-5.848L39.944 4.414A6.488 6.488 0 0146.09 0z" fill="url(#azGradA)" transform="translate(.587 4.468) scale(.91904)"/><path d="M97.28 81.607H37.987a2.743 2.743 0 00-1.874 4.751l38.1 35.562a5.991 5.991 0 004.087 1.61h33.574z" fill="#1D9BF0"/><path d="M46.09.002A6.434 6.434 0 0039.93 4.5L.644 120.897a6.469 6.469 0 006.106 8.653h32.48a6.942 6.942 0 005.328-4.531l7.834-23.089 27.985 26.101a6.618 6.618 0 004.165 1.519h36.396l-15.963-45.616-46.533.011L86.922.002z" fill="url(#azGradB)" transform="translate(.587 4.468) scale(.91904)"/><path d="M98.055 4.408A6.476 6.476 0 0091.917.002H46.575a6.478 6.478 0 016.137 4.406l39.35 116.594a6.476 6.476 0 01-6.137 8.55h45.344a6.48 6.48 0 006.136-8.55z" fill="url(#azGradC)" transform="translate(.587 4.468) scale(.91904)"/></svg>`,

        // 3) Official Google Cloud (GCP) 4-color logo
        gcp: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128"><path fill="#EA4335" d="M80.6 40.3h.4l-.2-.2 14-14v-.3c-11.8-10.4-28.1-14-43.2-9.5C36.5 20.8 24.9 32.8 20.7 48c.2-.1.5-.2.8-.2 5.2-3.4 11.4-5.4 17.9-5.4 2.2 0 4.3.2 6.4.6.1-.1.2-.1.3-.1 9-9.9 24.2-11.1 34.6-2.6h-.1z"/><path fill="#4285F4" d="M108.1 47.8c-2.3-8.5-7.1-16.2-13.8-22.1L80 39.9c6 4.9 9.5 12.3 9.3 20v2.5c16.9 0 16.9 25.2 0 25.2H63.9v20h-.1l.1.2h25.4c14.6.1 27.5-9.3 31.8-23.1 4.3-13.8-1-28.8-13-36.9z"/><path fill="#34A853" d="M39 107.9h26.3V87.7H39c-1.9 0-3.7-.4-5.4-1.1l-15.2 14.6v.2c6 4.3 13.2 6.6 20.7 6.6z"/><path fill="#FBBC05" d="M40.2 41.9c-14.9.1-28.1 9.3-32.9 22.8-4.8 13.6 0 28.5 11.8 37.3l15.6-14.9c-8.6-3.7-10.6-14.5-4-20.8 6.6-6.4 17.8-4.4 21.7 3.8L68 55.2C61.4 46.9 51.1 42 40.2 42.1z"/></svg>`,

        // 4) Official Oracle Cloud Infrastructure (OCI) red interlocking cloud + stadium mark
        oci: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><path fill="none" stroke="#FF3B30" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" d="M102 188H74c-25.4 0-46-20.6-46-46 0-22.7 16.5-41.6 38.2-45.3C75.6 69.8 101 52 131 52c34.5 0 63.1 25.4 67.9 58.6C216.8 115.8 230 132.3 230 152c0 19.9-16.1 36-36 36h-54"/><rect x="82" y="114" width="92" height="50" rx="25" fill="none" stroke="#FFFFFF" stroke-width="14"/></svg>`,

        // 5) Multicloud CSPM (Posture Shield + 4 connected Cloud Provider Nodes)
        cspm: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#7DD3FC" stroke-width="10" d="M52 72l36 22M204 72l-36 22M52 184l36-22M204 184l-36-22"/><circle cx="42" cy="66" r="16" fill="#FF9900"/><circle cx="214" cy="66" r="16" fill="#38BDF8"/><circle cx="42" cy="190" r="16" fill="#34D399"/><circle cx="214" cy="190" r="16" fill="#F87171"/><path fill="rgba(14,165,233,0.22)" stroke="#FFFFFF" stroke-width="15" d="M128 42l70 28v54c0 45.6-29.8 77.2-70 92-40.2-14.8-70-46.4-70-92V70l70-28z"/><path stroke="#FFFFFF" stroke-width="15" d="M98 128l20 20 42-44"/></g></svg>`,

        // 6) Guardrails & Multi-Account Organization Policies (Root Shield + Account Hierarchy)
        guardrails: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path fill="rgba(165,180,252,0.22)" d="M128 26l44 18v30c0 24.5-18.4 42.2-44 51-25.6-8.8-44-26.5-44-51V44l44-18z"/><path d="M114 74l10 10 20-22"/><path stroke="#C7D2FE" d="M128 126v30M54 156h148M54 156v24M128 156v24M202 156v24"/><rect x="30" y="180" width="48" height="42" rx="9" fill="rgba(255,255,255,0.14)"/><rect x="104" y="180" width="48" height="42" rx="9" fill="rgba(255,255,255,0.14)"/><rect x="178" y="180" width="48" height="42" rx="9" fill="rgba(255,255,255,0.14)"/></g></svg>`,

        // 7) AWS Security Hub (Central Hexagonal Security Hub Shield + Spoke Nodes)
        sechub: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"><path stroke="#FDA4AF" d="M128 28v30M214 78l-26 15M214 178l-26-15M128 228v-30M42 178l26-15M42 78l26 15"/><circle cx="128" cy="24" r="10" fill="#FFFFFF" stroke="none"/><circle cx="218" cy="76" r="10" fill="#FFFFFF" stroke="none"/><circle cx="218" cy="180" r="10" fill="#FFFFFF" stroke="none"/><circle cx="128" cy="232" r="10" fill="#FFFFFF" stroke="none"/><circle cx="38" cy="180" r="10" fill="#FFFFFF" stroke="none"/><circle cx="38" cy="76" r="10" fill="#FFFFFF" stroke="none"/><path fill="rgba(255,255,255,0.16)" stroke-width="14" d="M128 60l58 24v44c0 36-24.8 60.8-58 72-33.2-11.2-58-36-58-72V84l58-24z"/><path stroke-width="14" d="M104 128l16 16 34-36"/></g></svg>`,

        // 8) Official AWS IAM Architecture Icon
        iam: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="28 32 200 192"><path fill="#FFFFFF" d="M44.8 188.8h166.4V67.2H44.8zM217.6 64v128a3.2 3.2 0 0 1-3.2 3.2H41.6a3.2 3.2 0 0 1-3.2-3.2V64a3.2 3.2 0 0 1 3.2-3.2h172.8a3.2 3.2 0 0 1 3.2 3.2m-76.8 89.6h48v-6.4h-48zm41.6-19.2h16V128h-16zm-41.6 0h25.6V128h-25.6zm-48 12.8c0-1.763-1.434-3.2-3.2-3.2a3.203 3.203 0 0 0-3.2 3.2c0 1.763 1.434 3.2 3.2 3.2s3.2-1.437 3.2-3.2m6.4 0c0 4.166-2.685 7.683-6.4 9.011v6.989h-6.4v-6.992c-3.715-1.325-6.4-4.842-6.4-9.008c0-5.293 4.307-9.6 9.6-9.6s9.6 4.307 9.6 9.6m-38.4 25.578l57.58.022l.007-12.8H105.6v-6.4h12.787l.007-9.6H105.6v-6.4h12.797l.003-9.578L60.82 128zm9.6-51.175l38.4.016V99.2c.003-7.37-8.97-13.834-19.2-13.84h-.013c-10.214 0-19.174 6.467-19.18 13.84zm-16 54.371l.02-51.174a3.2 3.2 0 0 1 3.2-3.2l6.38.003l.006-22.403c.007-11.162 11.482-20.24 25.581-20.24h.013c14.118.006 25.603 9.088 25.6 20.24v22.422l6.4.004a3.2 3.2 0 0 1 3.2 3.2L124.78 176a3.2 3.2 0 0 1-3.2 3.2l-63.98-.026a3.2 3.2 0 0 1-3.2-3.2M192 115.2h6.4v-6.4H192zm-51.2 0H176v-6.4h-35.2z"/></svg>`,

        // 9) Amazon GuardDuty (Threat Detection Radar Shield)
        guardduty: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"><circle cx="128" cy="128" r="88" stroke-width="14"/><circle cx="128" cy="128" r="52" stroke="#A7F3D0" stroke-width="11"/><path stroke-width="12" d="M128 24v22M128 210v22M24 128h22M210 128h22"/><path fill="rgba(16,185,129,0.32)" stroke="none" d="M128 128L128 40A88 88 0 0 1 206 88z"/><path stroke-width="14" d="M128 128l62-56"/><circle cx="164" cy="95" r="13" fill="#6EE7B7" stroke="#FFFFFF" stroke-width="6"/><circle cx="128" cy="128" r="14" fill="#FFFFFF" stroke="none"/></g></svg>`,

        // 10) Official AWS KMS & CloudTrail Cryptography Architecture Icon
        kms: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="34 36 190 186"><path fill="#FFFFFF" d="M166.39 167.988h22.4v-6.4h-22.4zm-28.8 0h22.4v-6.4h-22.4zm-28.8 0h22.4v-6.4h-22.4zm35.2-25.6c0-3.53 2.874-6.4 6.4-6.4c3.53 0 6.4 2.87 6.4 6.4s-2.87 6.4-6.4 6.4c-3.526 0-6.4-2.87-6.4-6.4m19.2 0c0-7.059-5.738-12.8-12.8-12.8c-7.06 0-12.8 5.741-12.8 12.8s5.74 12.8 12.8 12.8c7.062 0 12.8-5.74 12.8-12.8m-44.8-6.4c3.53 0 6.4 2.87 6.4 6.4s-2.87 6.4-6.4 6.4c-3.526 0-6.4-2.87-6.4-6.4s2.874-6.4 6.4-6.4m0 19.2c7.062 0 12.8-5.74 12.8-12.8c0-7.059-5.738-12.8-12.8-12.8c-7.06 0-12.8 5.741-12.8 12.8s5.74 12.8 12.8 12.8m92.8-48v73.6a3.2 3.2 0 0 1-3.2 3.2h-99.2v-6.4h96v-67.2h-70.4v-6.4h73.6a3.2 3.2 0 0 1 3.2 3.2m-112.963 16.15a3.2 3.2 0 0 0-2.237 3.05v67.328l-7.677 6.583l-8.323-9.514v-8.397c0-.848-.336-1.664-.938-2.262l-7.334-7.338l7.334-7.337a3.2 3.2 0 0 0 .938-2.263v-6.4c0-.848-.336-1.664-.938-2.262l-7.334-7.338l7.334-7.337a3.2 3.2 0 0 0 .938-2.263V126.42c0-1.395-.902-2.63-2.234-3.05c-16.454-5.215-26.182-22.14-22.62-39.372c2.566-12.416 12.115-22.371 24.323-25.363c10.397-2.55 21.06-.32 29.251 6.102c8.186 6.422 12.88 16.064 12.88 26.451c0 14.57-9.606 27.792-23.363 32.15m29.763-32.15c0-12.365-5.587-23.843-15.331-31.488s-22.39-10.304-34.723-7.28c-14.596 3.575-26.004 15.463-29.07 30.282v.003C44.804 102.37 55.36 121.71 73.59 128.69v7.574l-8.662 8.663a3.2 3.2 0 0 0 0 4.525l8.662 8.662v3.75l-8.662 8.663a3.2 3.2 0 0 0 0 4.525l8.662 8.662v8.275c0 .775.282 1.523.794 2.11l11.2 12.8a3.2 3.2 0 0 0 4.49.32l11.2-9.6a3.2 3.2 0 0 0 1.116-2.43v-66.534c15.187-5.863 25.6-20.935 25.6-37.466m-40 7.584c-4.41 0-8-3.587-8-8c0-4.41 3.59-8 8-8c4.413 0 8 3.59 8 8c0 4.413-3.587 8-8 8m0-22.4c-7.94 0-14.4 6.461-14.4 14.4c0 7.943 6.46 14.4 14.4 14.4c7.942 0 14.4-6.457 14.4-14.4c0-7.939-6.458-14.4-14.4-14.4"/></svg>`,

        // 11) Official HashiCorp Terraform logo
        terraform: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 128 128"><g fill-rule="evenodd"><path d="M77.941 44.5v36.836L46.324 62.918V26.082z" fill="#FFFFFF"/><path d="M81.41 81.336l31.633-18.418V26.082L81.41 44.5z" fill="#C4B5FD"/><path d="M11.242 42.36L42.86 60.776V23.941L11.242 5.523zM77.941 85.375L46.324 66.957v36.82l31.617 18.418z" fill="#FFFFFF"/></g></svg>`,

        // 12) Official Python Dual-Snake logo
        python: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="4 6 120 116"><defs><linearGradient id="pyGradA" gradientUnits="userSpaceOnUse" x1="70.252" y1="1237.476" x2="170.659" y2="1151.089" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)"><stop offset="0" stop-color="#62B6F5"/><stop offset="1" stop-color="#3776AB"/></linearGradient><linearGradient id="pyGradB" gradientUnits="userSpaceOnUse" x1="209.474" y1="1098.811" x2="173.62" y2="1149.537" gradientTransform="matrix(.563 0 0 -.568 -29.215 707.817)"><stop offset="0" stop-color="#FFD43B"/><stop offset="1" stop-color="#FFE873"/></linearGradient></defs><path fill="url(#pyGradA)" d="M63.391 1.988c-4.222.02-8.252.379-11.8 1.007-10.45 1.846-12.346 5.71-12.346 12.837v9.411h24.693v3.137H29.977c-7.176 0-13.46 4.313-15.426 12.521-2.268 9.405-2.368 15.275 0 25.096 1.755 7.311 5.947 12.519 13.124 12.519h8.491V67.234c0-8.151 7.051-15.34 15.426-15.34h24.665c6.866 0 12.346-5.654 12.346-12.548V15.833c0-6.693-5.646-11.72-12.346-12.837-4.244-.706-8.645-1.027-12.866-1.008zM50.037 9.557c2.55 0 4.634 2.117 4.634 4.721 0 2.593-2.083 4.69-4.634 4.69-2.56 0-4.633-2.097-4.633-4.69-.001-2.604 2.073-4.721 4.633-4.721z" transform="translate(0 10.26)"/><path fill="url(#pyGradB)" d="M91.682 28.38v10.966c0 8.5-7.208 15.655-15.426 15.655H51.591c-6.756 0-12.346 5.783-12.346 12.549v23.515c0 6.691 5.818 10.628 12.346 12.547 7.816 2.297 15.312 2.713 24.665 0 6.216-1.801 12.346-5.423 12.346-12.547v-9.412H63.938v-3.138h37.012c7.176 0 9.852-5.005 12.348-12.519 2.578-7.735 2.467-15.174 0-25.096-1.774-7.145-5.161-12.521-12.348-12.521h-9.268zM77.809 87.927c2.561 0 4.634 2.097 4.634 4.692 0 2.602-2.074 4.719-4.634 4.719-2.55 0-4.633-2.117-4.633-4.719 0-2.595 2.083-4.692 4.633-4.692z" transform="translate(0 10.26)"/></svg>`,

        // 13) Official Amazon EventBridge Architecture Icon
        eventbridge: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="30 30 196 196"><path fill="#FFFFFF" d="M171.702 211.2c-6.858 0-12.44-5.61-12.44-12.509s5.582-12.509 12.44-12.509s12.438 5.61 12.438 12.51c0 6.898-5.581 12.508-12.438 12.508m-27.278-54.4h-33.071L94.815 128l16.538-28.8h33.071L160.96 128zM88.387 69.818c-6.857 0-12.438-5.61-12.438-12.51c0-6.898 5.581-12.508 12.438-12.508c6.861 0 12.443 5.61 12.443 12.509s-5.582 12.509-12.443 12.509m83.315 109.964c-2.362 0-4.614.458-6.699 1.261l-13.514-22.931l-.713.426L167.39 129.6a3.23 3.23 0 0 0 0-3.2l-18.374-32a3.18 3.18 0 0 0-2.755-1.6h-33.435l.13-.077l-12.39-21.03c4.047-3.469 6.628-8.627 6.628-14.384c0-10.426-8.436-18.909-18.807-18.909c-10.367 0-18.803 8.483-18.803 18.909s8.436 18.909 18.803 18.909c2.365 0 4.618-.458 6.702-1.261l11.567 19.625L88.384 126.4a3.23 3.23 0 0 0 0 3.2l18.377 32c.57.992 1.62 1.6 2.756 1.6h36.744c.264 0 .521-.042.77-.102l12.496 21.21c-4.051 3.468-6.629 8.626-6.629 14.383c0 10.426 8.433 18.909 18.804 18.909s18.803-8.483 18.803-18.909s-8.433-18.909-18.803-18.909m18.968-77.05c-6.857 0-12.436-5.609-12.436-12.508c0-6.9 5.579-12.509 12.436-12.509s12.44 5.61 12.44 12.509c0 6.9-5.582 12.509-12.44 12.509m23.303 23.668l-12.08-21.04c4.592-3.453 7.58-8.944 7.58-15.136c0-10.426-8.432-18.909-18.803-18.909c-2.638 0-5.152.554-7.433 1.549l-9.849-17.155a3.18 3.18 0 0 0-2.756-1.6h-39.448v6.4h37.612l9.11 15.872c-3.703 3.456-6.036 8.374-6.036 13.843c0 10.426 8.433 18.909 18.8 18.909c1.932 0 3.8-.298 5.556-.845L207.545 128l-15.892 27.674l5.512 3.2l16.808-29.274a3.21 3.21 0 0 0 0-3.2m-146.04 50.39c-6.86 0-12.442-5.612-12.442-12.508c0-6.9 5.581-12.51 12.442-12.51c6.857 0 12.439 5.61 12.439 12.51c0 6.896-5.582 12.508-12.44 12.508m10.393 3.236c5.062-3.392 8.41-9.181 8.41-15.744c0-10.426-8.436-18.91-18.803-18.91c-3.004 0-5.833.73-8.353 1.994L48.458 128l18.428-32.093l-5.515-3.2L42.027 126.4a3.21 3.21 0 0 0 0 3.2l12.388 21.568c-3.268 3.405-5.289 8.022-5.289 13.114c0 10.425 8.436 18.908 18.807 18.908c1.562 0 3.074-.214 4.528-.579l10.15 17.68c.57.989 1.62 1.6 2.757 1.6h39.451v-6.4H87.204z"/></svg>`,

        // 14) Checkov (Policy-as-Code Shield + IaC Brackets Checkmark)
        checkov: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="none" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"><path fill="rgba(34,197,94,0.22)" stroke-width="14" d="M128 26l78 30v60c0 50.8-33.2 86-78 104-44.8-18-78-53.2-78-104V56l78-30z"/><path stroke="#BBF7D0" stroke-width="11" d="M88 94c-10 0-14 5-14 14v8c0 6-4 10-10 10 6 0 10 4 10 10v8c0 9 4 14 14 14M168 94c10 0 14 5 14 14v8c0 6 4 10 10 10-6 0-10 4-10 10v8c0 9-4 14-14 14"/><path stroke-width="15" d="M104 128l16 17 34-36"/></g></svg>`,

        // 15) Official GitHub Actions Workflow Logo
        githubactions: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-6 -6 140 140"><path fill="#58A6FF" d="M26.666 0C11.97 0 0 11.97 0 26.666c0 12.87 9.181 23.651 21.334 26.13v37.87c0 11.77 9.68 21.334 21.332 21.334h.195c1.302 9.023 9.1 16 18.473 16C71.612 128 80 119.612 80 109.334s-8.388-18.668-18.666-18.668c-9.372 0-17.17 6.977-18.473 16h-.195c-8.737 0-16-7.152-16-16V63.779a18.514 18.514 0 0 0 13.24 5.555h2.955c1.303 9.023 9.1 16 18.473 16 9.372 0 17.169-6.977 18.47-16h11.057c1.303 9.023 9.1 16 18.473 16 10.278 0 18.666-8.39 18.666-18.668C128 56.388 119.612 48 109.334 48c-9.373 0-17.171 6.977-18.473 16H79.805c-1.301-9.023-9.098-16-18.471-16s-17.171 6.977-18.473 16h-2.955c-6.433 0-11.793-4.589-12.988-10.672 14.58-.136 26.416-12.05 26.416-26.662C53.334 11.97 41.362 0 26.666 0zm0 5.334A21.292 21.292 0 0 1 48 26.666 21.294 21.294 0 0 1 26.666 48 21.292 21.292 0 0 1 5.334 26.666 21.29 21.29 0 0 1 26.666 5.334zm-5.215 7.541C18.67 12.889 16 15.123 16 18.166v17.043c0 4.043 4.709 6.663 8.145 4.533l13.634-8.455c3.257-2.02 3.274-7.002.032-9.045l-13.635-8.59a5.024 5.024 0 0 0-2.725-.777zm-.117 5.291 13.635 8.588-13.635 8.455V18.166zm40 35.168a13.29 13.29 0 0 1 13.332 13.332A13.293 13.293 0 0 1 61.334 80 13.294 13.294 0 0 1 48 66.666a13.293 13.293 0 0 1 13.334-13.332zm48 0a13.29 13.29 0 0 1 13.332 13.332A13.293 13.293 0 0 1 109.334 80 13.294 13.294 0 0 1 96 66.666a13.293 13.293 0 0 1 13.334-13.332z"/><path fill="#FFFFFF" d="M66.766 60.285a2.667 2.667 0 0 0-1.887.78l-6.3 6.294-2.093-2.084a2.667 2.667 0 0 0-3.771.006 2.667 2.667 0 0 0 .008 3.772l3.974 3.96a2.667 2.667 0 0 0 3.766-.001l8.185-8.174a2.667 2.667 0 0 0 .002-3.772 2.667 2.667 0 0 0-1.884-.78zm48 0a2.667 2.667 0 0 0-1.887.78l-6.3 6.294-2.093-2.084a2.667 2.667 0 0 0-3.771.006 2.667 2.667 0 0 0 .008 3.772l3.974 3.96a2.667 2.667 0 0 0 3.766-.001l8.185-8.174a2.667 2.667 0 0 0 .002-3.772 2.667 2.667 0 0 0-1.884-.78zM21.334 18.166l13.635 8.588-13.635 8.455V18.166z"/><path fill="#93C5FD" d="M109.334 90.666c-9.383 0-17.188 6.993-18.477 16.031a2.667 2.667 0 0 0-.265-.011l-2.7.09a2.667 2.667 0 0 0-2.578 2.751 2.667 2.667 0 0 0 2.752 2.578l2.7-.087a2.667 2.667 0 0 0 .097-.006C92.17 121.029 99.965 128 109.334 128c10.278 0 18.666-8.388 18.666-18.666s-8.388-18.668-18.666-18.668zm0 5.334a13.293 13.293 0 0 1 13.332 13.334 13.29 13.29 0 0 1-13.332 13.332A13.293 13.293 0 0 1 96 109.334 13.294 13.294 0 0 1 109.334 96z"/></svg>`,

        // 16) Security Groups & NSGs (Dashed SG Virtual Perimeter + Stateful Shield + Allow/Deny Traffic Rules)
        secgroup: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="76" y="32" width="150" height="192" rx="28" fill="rgba(59,130,246,0.16)" stroke="#93C5FD" stroke-width="11" stroke-dasharray="22 16"/><path fill="rgba(15,23,42,0.72)" stroke="#FFFFFF" stroke-width="13" d="M154 74l44 18v36c0 30-19 50-44 60-25-10-44-30-44-60V92l44-18z"/><circle cx="154" cy="122" r="10" fill="#38BDF8"/><path stroke="#38BDF8" stroke-width="11" d="M154 132v18"/><path stroke="#4ADE80" stroke-width="15" d="M22 96h72M74 76l22 20-22 20"/><path stroke="#F87171" stroke-width="15" d="M22 168h32"/><circle cx="76" cy="168" r="23" fill="#172554"/><path stroke="#F87171" stroke-width="13" d="M63 155l26 26M89 155l-26 26"/></g></svg>`,

        // 17) Official Aqua Trivy Geometric Emblem
        trivy: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-2 -2 28 28"><path fill="#FFFFFF" d="M4.375 7.311 1.962 5.918a.1.1 0 0 1 0-.174L11.828.047a.343.343 0 0 1 .344 0l9.864 5.696a.1.1 0 0 1 0 .175L19.624 7.31a.962.962 0 0 1-.052-.074c-.914-1.478-2.124-2.592-3.596-3.31-4.088-1.994-9.164-.505-11.6 3.385ZM12.262 23.899v-3.14c5.693-2.087 9.01-7.766 7.588-12.985l2.436-1.42a.1.1 0 0 1 .151.088v11.645a.1.1 0 0 1-.05.087l-9.973 5.812a.1.1 0 0 1-.152-.087Zm-.559-3.141v3.14a.1.1 0 0 1-.151.086l-9.933-5.81a.114.114 0 0 1-.056-.099V6.436a.1.1 0 0 1 .15-.087l2.44 1.41c-1.455 5.307 1.846 10.993 7.55 13ZM7.013 8.834 4.807 7.561c2.306-3.665 7.094-5.066 10.95-3.186 1.385.676 2.526 1.727 3.39 3.124l.04.062-2.195 1.268a5.57 5.57 0 0 0-2.429-2.307c-2.603-1.27-5.901-.253-7.552 2.311Zm9.337 5.2c.813-1.371 1.088-2.99.798-4.685l2.255-1.314c1.245 4.86-1.864 10.169-7.14 12.192v-3.072c1.86-.67 3.272-1.747 4.087-3.12ZM4.6 8.018l2.27 1.31c-.225 1.571.112 3.204.951 4.606.919 1.536 2.225 2.629 3.881 3.25v3.045C6.327 18.25 3.297 13.042 4.601 8.017Z"/><path fill="#67E8F9" d="m9.903 10.504-2.459-1.42c1.52-2.34 4.53-3.268 6.9-2.112a5.075 5.075 0 0 1 2.216 2.108l-2.471 1.427a2.311 2.311 0 0 0-2.03-1.195c-.825 0-1.645.43-2.156 1.192Zm4.338.522 2.443-1.408c.22 1.51-.043 2.945-.765 4.162-.735 1.238-1.998 2.224-3.658 2.856v-2.631c1.25-.691 1.968-1.771 1.98-2.979ZM8.25 13.676A6.576 6.576 0 0 1 7.34 9.6l2.446 1.412c-.016 1.271.73 2.437 1.917 2.997v2.624a6.977 6.977 0 0 1-3.453-2.956Zm3.853-.148-.137.073-.157-.075c-1.023-.504-1.524-1.606-1.557-2.417a1.99 1.99 0 0 1 .004-.23 2.153 2.153 0 0 1 1.163-.957c.508-.178 1.034-.153 1.444.071.6.327.84.797.86.86.008.156.004.253.004.256-.038.981-.63 1.863-1.624 2.419Z"/></svg>`,

        // 18) Official Linux Tux Mascot (with subtle rim outline for dark slate visibility)
        linux: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="-19.5 -6 295 302"><defs><linearGradient id="tuxBelly" x1="50%" x2="50%" y1="90%" y2="20%"><stop offset="0%" stop-color="#FFF5E6"/><stop offset="100%" stop-color="#CBD5E1"/></linearGradient><linearGradient id="tuxGold" x1="35%" x2="65%" y1="25%" y2="95%"><stop offset="0%" stop-color="#FFA63F"/><stop offset="100%" stop-color="#FACC15"/></linearGradient></defs><g fill="none"><path fill="#0F172A" stroke="#94A3B8" stroke-width="6" d="M63.213 215.474c-11.387-16.346-13.591-69.606 12.947-102.39C89.292 97.383 92.69 86.455 93.7 71.67c.734-16.805-11.846-66.851 35.537-70.616c48.027-3.857 45.364 43.526 45.088 68.596c-.183 21.12 15.52 33.15 26.355 49.68c19.927 30.303 18.274 82.461-3.765 110.745c-27.916 35.354-51.791 20.018-67.678 21.304c-29.752 1.745-30.762 17.54-66.024-35.905Z"/><path fill="#0F172A" stroke="#94A3B8" stroke-width="5" d="M176.805 117.86c13.59 11.02 38.292 49.587 2.204 74.748c-11.846 7.806 10.468 32.508 23.049 19.927c43.618-43.894-1.102-94.308-16.53-111.664c-13.774-15.151-25.987 3.49-8.723 16.989Z"/><path fill="#0F172A" stroke="#94A3B8" stroke-width="5" d="M79.925 122.727c-8.907 14.509-30.211 48.669-1.652 66.484c38.384 23.6 27.548 47.108-7.53 25.895c-49.404-29.568-5.97-89.257 13.774-112.03c22.59-25.529 4.316 4.683-4.592 19.65Z"/><path fill="url(#tuxBelly)" d="M81.027 145.684c6.52-14.785 20.386-40.772 20.662-60.883c0-15.978 47.843-19.835 51.7-3.856c3.856 15.978 13.59 39.853 19.834 51.424c6.245 11.478 24.335 48.118 5.051 80.074c-17.356 28.284-69.973 50.69-98.073-3.856c-9.55-18.917-7.806-42.333.826-62.903Z"/><ellipse cx="108" cy="55" rx="10" ry="15" fill="#FFFFFF"/><ellipse cx="141" cy="55" rx="13" ry="17" fill="#FFFFFF"/><circle cx="110" cy="57" r="5.5" fill="#0F172A"/><circle cx="139" cy="57" r="6.5" fill="#0F172A"/><path fill="url(#tuxGold)" stroke="#D97706" stroke-width="5" d="M61.835 258.542c-20.57-10.928-50.414 2.112-39.578-27.457c2.204-6.704-3.214-16.805.275-23.325c4.133-7.989 13.04-6.244 18.366-11.57c5.234-5.51 8.54-15.06 18.366-13.59c9.734 1.468 16.254 13.406 23.049 28.099c5.05 10.468 22.865 25.253 21.672 37.007c-1.47 17.998-21.948 21.396-42.15 10.836Z"/><path fill="url(#tuxGold)" stroke="#D97706" stroke-width="5" d="M204.445 253.49c15.06-18.273 48.578-14.508 25.988-39.577c-4.775-5.418-3.306-16.989-9.183-21.947c-6.887-6.061-14.509-1.102-21.488-4.224c-6.979-3.398-14.325-9.918-22.865-5.327c-8.54 4.684-9.459 16.805-10.285 32.783c-.735 11.479-11.203 30.671-5.602 41.231c8.081 16.346 29.11 14.142 43.435-2.938Z"/><path fill="url(#tuxGold)" stroke="#D97706" stroke-width="4" d="M107.107 66.344c3.673-3.398 12.58-13.774 29.477-2.939c3.122 2.02 5.693 2.204 11.662 4.775c12.03 4.96 6.336 16.897-6.52 20.937c-5.51 1.745-10.468 8.449-20.386 7.806c-8.54-.46-10.744-6.06-15.978-9.091c-9.275-5.234-10.652-12.305-5.602-16.07c5.051-3.765 6.98-5.143 7.347-5.418Z"/></g></svg>`,

        // 19) AWS Certified AI Practitioner (AIF-C01) Hexagonal Credential Badge + AI Sparkle & Smile
        awsAiCert: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs><linearGradient id="aifHex" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0F172A"/></linearGradient></defs><g fill="none" stroke-linecap="round" stroke-linejoin="round"><polygon points="128,18 222,72 222,184 128,238 34,184 34,72" fill="url(#aifHex)" stroke="#CBD5E1" stroke-width="12"/><polygon points="128,36 206,81 206,175 128,220 50,175 50,81" stroke="#38BDF8" stroke-width="4" stroke-opacity="0.65"/><path fill="#38BDF8" d="M128 56l11 27 27 11-27 11-11 27-11-27-27-11 27-11z"/><circle cx="176" cy="76" r="6" fill="#FF9900"/><circle cx="80" cy="126" r="5" fill="#FFFFFF"/><path stroke="#FF9900" stroke-width="12" d="M78 168c30 22 70 22 100 0"/><path stroke="#FF9900" stroke-width="10" d="M164 164l18 2-4 18"/></g></svg>`,

        // 20) Certified LLM Security Professional (CLLMSP - Red Team Leaders) Shield + MCP/LLM Nodes
        cllmsp: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><defs><linearGradient id="rtlShield" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#DC2626"/><stop offset="100%" stop-color="#7F1D1D"/></linearGradient></defs><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path fill="url(#rtlShield)" stroke="#FCA5A5" stroke-width="12" d="M128 22l82 32v62c0 52.4-34.6 88.8-82 108-47.4-19.2-82-55.6-82-108V54l82-32z"/><path stroke="#FFFFFF" stroke-width="9" d="M128 74l-42 26v46l42 26 42-26v-46z"/><path stroke="#FCA5A5" stroke-width="7" d="M86 100l42 24 42-24M128 124v48"/><circle cx="128" cy="74" r="9" fill="#FFFFFF"/><circle cx="86" cy="100" r="8" fill="#FFFFFF"/><circle cx="170" cy="100" r="8" fill="#FFFFFF"/><circle cx="128" cy="124" r="11" fill="#FDE047"/><circle cx="86" cy="146" r="8" fill="#FFFFFF"/><circle cx="170" cy="146" r="8" fill="#FFFFFF"/><circle cx="128" cy="172" r="9" fill="#FFFFFF"/></g></svg>`
    };

    // ==================== 2. 20 MULTICLOUD SECURITY, CSPM, GUARDRAILS & AUTOMATION KEYCAPS ====================
    const SKILLS = [
        // Row 1 (1 - 5): As 4 Nuvens (AWS, Azure, GCP, OCI) + CSPM Multicloud Unificado
        {
            id: 'aws', key: '1', code: 'Digit1', label: 'AWS',
            color: '#FF9900', capColor: '#232F3E',
            category: 'Segurança Multicloud • Amazon Web Services',
            title: 'Amazon Web Services (AWS)',
            quote: 'Arquitetura segura em nuvem: guardrails, identidade restrita e automação de ponta a ponta.',
            chips: ['AWS IAM & SCPs', 'GuardDuty & Config', 'CloudTrail & KMS', 'CIS AWS Foundations'],
            en: {
                category: 'Multicloud Security • Amazon Web Services',
                title: 'Amazon Web Services (AWS)',
                quote: 'Secure cloud architecture: guardrails, least-privilege identity, and end-to-end security automation.',
                chips: ['AWS IAM & SCPs', 'GuardDuty & Config', 'CloudTrail & KMS', 'CIS AWS Foundations']
            },
            icon: 'aws'
        },
        {
            id: 'azure', key: '2', code: 'Digit2', label: 'AZURE',
            color: '#0089D6', capColor: '#132848',
            category: 'Segurança Multicloud • Microsoft Azure',
            title: 'Microsoft Azure Security',
            quote: 'Governança de Subscriptions, políticas preventivas, RBAC restrito e identidade blindada no Entra ID.',
            chips: ['Azure Policy', 'Entra ID & RBAC', 'Management Groups', 'Network Security Groups'],
            en: {
                category: 'Multicloud Security • Microsoft Azure',
                title: 'Microsoft Azure Security',
                quote: 'Subscription governance, preventive policies, strict RBAC, and hardened identity in Entra ID.',
                chips: ['Azure Policy', 'Entra ID & RBAC', 'Management Groups', 'Network Security Groups']
            },
            icon: 'azure'
        },
        {
            id: 'gcp', key: '3', code: 'Digit3', label: 'GCP',
            color: '#4285F4', capColor: '#1B263B',
            category: 'Segurança Multicloud • Google Cloud',
            title: 'Google Cloud (GCP) Security',
            quote: 'Hierarquia de projetos, Organization Policies e controle rigoroso de Service Accounts e IAM.',
            chips: ['Organization Policies', 'GCP IAM', 'Service Accounts', 'VPC Firewall Rules'],
            en: {
                category: 'Multicloud Security • Google Cloud',
                title: 'Google Cloud (GCP) Security',
                quote: 'Resource hierarchy governance, Organization Policies, and strict IAM & Service Account controls.',
                chips: ['Organization Policies', 'GCP IAM', 'Service Accounts', 'VPC Firewall Rules']
            },
            icon: 'gcp'
        },
        {
            id: 'oci', key: '4', code: 'Digit4', label: 'OCI',
            color: '#F80000', capColor: '#2D1418',
            category: 'Segurança Multicloud • Oracle Cloud',
            title: 'Oracle Cloud (OCI) Security',
            quote: 'Isolamento por Compartments, políticas granulares de acesso e postura segura para workloads corporativos.',
            chips: ['OCI Compartments', 'OCI IAM Policies', 'Security Lists & NSGs', 'VCN Isolation'],
            en: {
                category: 'Multicloud Security • Oracle Cloud',
                title: 'Oracle Cloud (OCI) Security',
                quote: 'Compartment isolation, granular IAM policies, and hardened posture for enterprise workloads.',
                chips: ['OCI Compartments', 'OCI IAM Policies', 'Security Lists & NSGs', 'VCN Isolation']
            },
            icon: 'oci'
        },
        {
            id: 'cspm', key: '5', code: 'Digit5', label: 'CSPM',
            color: '#0EA5E9', capColor: '#074C75',
            category: 'Gestão de Postura em Nuvem (CSPM)',
            title: 'CSPM Multicloud',
            quote: 'Visibilidade unificada de postura nas 4 nuvens: caçando misconfigurations em AWS, Azure, GCP e OCI antes que virem incidente.',
            chips: ['Postura Multicloud', 'AWS • Azure • GCP • OCI', 'Misconfigurations', 'Compliance Contínuo'],
            en: {
                category: 'Cloud Security Posture Management (CSPM)',
                title: 'Multicloud CSPM',
                quote: 'Unified posture visibility across all 4 clouds: hunting misconfigurations in AWS, Azure, GCP, and OCI before they become incidents.',
                chips: ['Multicloud Posture', 'AWS • Azure • GCP • OCI', 'Misconfigurations', 'Continuous Compliance']
            },
            icon: 'cspm'
        },

        // Row 2 (Q - T): Guardrails, Governança de Contas, Detecção & Criptografia
        {
            id: 'guardrails', key: 'Q', code: 'KeyQ', label: 'GRDL',
            color: '#6366F1', capColor: '#312E81',
            category: 'Controles Preventivos & Detetivos',
            title: 'Guardrails & Org Policies',
            quote: 'Trilhos preventivos na raiz das organizações: bloqueando ações perigosas e regiões não autorizadas.',
            chips: ['SCPs & Org Policies', 'Azure Policy', 'Region Lockdown', 'Governança Multi-Account'],
            en: {
                category: 'Preventive & Detective Controls',
                title: 'Guardrails & Org Policies',
                quote: 'Preventive guardrails at the organization root: blocking risky actions and unauthorized regions.',
                chips: ['SCPs & Org Policies', 'Azure Policy', 'Region Lockdown', 'Multi-Account Governance']
            },
            icon: 'guardrails'
        },
        {
            id: 'sechub', key: 'W', code: 'KeyW', label: 'SHUB',
            color: '#F43F5E', capColor: '#881337',
            category: 'Baseline AWS & Postura de Segurança',
            title: 'AWS Security Hub & Config',
            quote: 'Centralizando findings e regras de conformidade CIS/FSBP na arquitetura do AWS Secure Baseline.',
            chips: ['AWS Security Hub', 'AWS Config Rules', 'CIS Benchmark', 'AWS FSBP'],
            en: {
                category: 'AWS Baseline & Security Posture',
                title: 'AWS Security Hub & Config',
                quote: 'Centralizing security findings and CIS/FSBP compliance rules in the AWS Secure Baseline architecture.',
                chips: ['AWS Security Hub', 'AWS Config Rules', 'CIS Benchmark', 'AWS FSBP']
            },
            icon: 'sechub'
        },
        {
            id: 'iam', key: 'E', code: 'KeyE', label: 'IAM',
            color: '#EF4444', capColor: '#7F1D1D',
            category: 'Identidade em Nuvem & Zero Trust',
            title: 'Cloud IAM & Least Privilege',
            quote: 'Na nuvem, identidade é o perímetro — privilégio mínimo em Roles, Policies e workloads (EKS, ECS, EC2 e S3).',
            chips: ['Least Privilege', 'Zero Trust Identity', 'MFA & Federação', 'Revisão de Acessos'],
            en: {
                category: 'Cloud Identity & Zero Trust',
                title: 'Cloud IAM & Least Privilege',
                quote: 'In the cloud, identity is the perimeter — enforcing least privilege across Roles, Policies, and workloads (EKS, ECS, EC2 & S3).',
                chips: ['Least Privilege', 'Zero Trust Identity', 'MFA & Federation', 'Access Reviews']
            },
            icon: 'iam'
        },
        {
            id: 'guardduty', key: 'R', code: 'KeyR', label: 'GD',
            color: '#10B981', capColor: '#064E3B',
            category: 'Detecção de Ameaças em Nuvem',
            title: 'Amazon GuardDuty',
            quote: 'Guardrails detetivos monitorando chamadas suspeitas de API e comportamentos anômalos 24/7.',
            chips: ['Threat Detection', 'Análise Comportamental', 'Alertas Críticos', 'Detecção em Tempo Real'],
            en: {
                category: 'Cloud Threat Detection',
                title: 'Amazon GuardDuty',
                quote: 'Detective guardrails continuously monitoring suspicious API calls and anomalous behavior 24/7.',
                chips: ['Threat Detection', 'Behavioral Analysis', 'Critical Alerts', 'Real-Time Detection']
            },
            icon: 'guardduty'
        },
        {
            id: 'kms', key: 'T', code: 'KeyT', label: 'KMS',
            color: '#8B5CF6', capColor: '#4C1D95',
            category: 'Proteção de Dados & Trilhas de Auditoria',
            title: 'KMS, CloudTrail & Storage Seguro',
            quote: 'Criptografia gerenciada, trilhas imutáveis de auditoria e zero buckets públicos expostos.',
            chips: ['AWS KMS', 'CloudTrail Multi-Region', 'Block Public Access', 'Rotação de Chaves'],
            en: {
                category: 'Data Protection & Audit Trails',
                title: 'KMS, CloudTrail & Secure Storage',
                quote: 'Managed key encryption, immutable multi-region audit trails, and zero publicly exposed buckets.',
                chips: ['AWS KMS', 'Multi-Region CloudTrail', 'Block Public Access', 'Key Rotation']
            },
            icon: 'kms'
        },

        // Row 3 (A - G): Automações CloudSec, IaC, Policy-as-Code & CI/CD
        {
            id: 'terraform', key: 'A', code: 'KeyA', label: 'TF',
            color: '#8B5CF6', capColor: '#3B1D7A',
            category: 'Segurança como Código (IaC)',
            title: 'Terraform (Security as Code)',
            quote: 'Guardrails e baselines multicloud codificados em Terraform (HCL) e CloudFormation: padronizados, auditáveis e sem drift manual.',
            chips: ['Terraform (HCL)', 'CloudFormation', 'Baselines de Segurança', 'Prevenção de Drift'],
            en: {
                category: 'Security as Code (IaC)',
                title: 'Terraform (Security as Code)',
                quote: 'Multicloud guardrails and security baselines codified in Terraform (HCL) and CloudFormation: standardized, auditable, and drift-free.',
                chips: ['Terraform (HCL)', 'CloudFormation', 'Security Baselines', 'Drift Prevention']
            },
            icon: 'terraform'
        },
        {
            id: 'python', key: 'S', code: 'KeyS', label: 'PY',
            color: '#3776AB', capColor: '#16283E',
            category: 'Automação CloudSec & IA/ML',
            title: 'CloudSec & IA/ML em Python',
            quote: 'Scripts, SDKs e automações com IA/ML acelerando checagens de postura, remediações e indicadores de segurança.',
            chips: ['Python', 'Automação IA/ML', 'SDKs & APIs Cloud', 'Análise com Pandas'],
            en: {
                category: 'CloudSec & AI/ML Automation',
                title: 'Python CloudSec & AI/ML',
                quote: 'Scripts, cloud SDKs, and AI/ML automation accelerating posture checks, remediations, and security metrics.',
                chips: ['Python', 'AI/ML Automation', 'Cloud SDKs & APIs', 'Data Analysis (Pandas)']
            },
            icon: 'python'
        },
        {
            id: 'eventbridge', key: 'D', code: 'KeyD', label: 'EVNT',
            color: '#EC4899', capColor: '#831843',
            category: 'Automação Orientada a Eventos',
            title: 'EventBridge & Resposta Automática',
            quote: 'Desvio crítico detectado? Automação orientada a eventos dispara alertas e fluxos em segundos.',
            chips: ['Amazon EventBridge', 'Alertas SNS', 'Event-Driven SecOps', 'Resposta Automatizada'],
            en: {
                category: 'Event-Driven Security Automation',
                title: 'EventBridge & Auto-Response',
                quote: 'Critical drift detected? Event-driven security workflows trigger alerts and automated flows in seconds.',
                chips: ['Amazon EventBridge', 'SNS Alerts', 'Event-Driven SecOps', 'Automated Response']
            },
            icon: 'eventbridge'
        },
        {
            id: 'checkov', key: 'F', code: 'KeyF', label: 'CKV',
            color: '#22C55E', capColor: '#14532D',
            category: 'Policy-as-Code & Shift-Left',
            title: 'Checkov (Policy-as-Code)',
            quote: 'Guardrail preventivo antes do deploy: barrando código Terraform inseguro ainda no Pull Request.',
            chips: ['Checkov', 'Policy-as-Code', 'IaC Security Scan', 'Shift-Left Cloud'],
            en: {
                category: 'Policy-as-Code & Shift-Left',
                title: 'Checkov (Policy-as-Code)',
                quote: 'Preventive shift-left guardrail: blocking insecure Terraform configurations right at the Pull Request.',
                chips: ['Checkov', 'Policy-as-Code', 'IaC Security Scan', 'Shift-Left Cloud']
            },
            icon: 'checkov'
        },
        {
            id: 'cicd', key: 'G', code: 'KeyG', label: 'CI/CD',
            color: '#2088FF', capColor: '#152C5B',
            category: 'Security Gates Automatizados',
            title: 'GitHub Actions & Security Gates',
            quote: 'Esteiras DevSecOps em paralelo bloqueando automaticamente deploys com segredos ou falhas.',
            chips: ['GitHub Actions', 'Security Gates', 'Gitleaks + Checkov + Trivy', 'DevSecOps'],
            en: {
                category: 'Automated Security Gates',
                title: 'GitHub Actions & Security Gates',
                quote: 'Parallel DevSecOps pipelines automatically blocking deployments containing leaked secrets or flaws.',
                chips: ['GitHub Actions', 'Security Gates', 'Gitleaks + Checkov + Trivy', 'DevSecOps']
            },
            icon: 'githubactions'
        },

        // Row 4 (Z - B): Security Groups, Scanners & Certificações em IA / MCP Security
        {
            id: 'secgroup', key: 'Z', code: 'KeyZ', label: 'SG',
            color: '#3B82F6', capColor: '#172554',
            category: 'Firewall Stateful & Microssegmentação',
            title: 'Security Groups & NSGs',
            quote: 'Controle stateful de tráfego nas nuvens: zero portas críticas (SSH/RDP) expostas para 0.0.0.0/0 e regras restritas por menor privilégio.',
            chips: ['AWS Security Groups', 'Azure & OCI NSGs', 'GCP Firewall Rules', 'Zero 0.0.0.0/0 Exposto'],
            en: {
                category: 'Stateful Firewall & Microsegmentation',
                title: 'Security Groups & NSGs',
                quote: 'Stateful traffic control across clouds: zero critical ports (SSH/RDP) exposed to 0.0.0.0/0 and strict least-privilege rules.',
                chips: ['AWS Security Groups', 'Azure & OCI NSGs', 'GCP Firewall Rules', 'Zero 0.0.0.0/0 Exposed']
            },
            icon: 'secgroup'
        },
        {
            id: 'trivy', key: 'X', code: 'KeyX', label: 'TRIVY',
            color: '#06B6D4', capColor: '#0E4F63',
            category: 'Varredura de Containers & Artefatos',
            title: 'Aqua Trivy Scanner',
            quote: 'Varredura automatizada barrando imagens com CVEs críticas ou altas antes da produção.',
            chips: ['Aqua Trivy', 'Container Vuln Scan', 'SBOM & Pacotes OS', 'Bloqueio em Pipeline'],
            en: {
                category: 'Container & Artifact Scanning',
                title: 'Aqua Trivy Scanner',
                quote: 'Automated container image scanning blocking critical or high CVEs before production.',
                chips: ['Aqua Trivy', 'Container Vuln Scan', 'SBOM & OS Packages', 'Pipeline Gate']
            },
            icon: 'trivy'
        },
        {
            id: 'linux', key: 'C', code: 'KeyC', label: 'LINUX',
            color: '#94A3B8', capColor: '#1E293B',
            category: 'Hardening de Hosts, SSH & Sandbox',
            title: 'Linux, OpenSSH & Gitleaks',
            quote: 'Hardening de instâncias Linux, execução isolada em VM via SSH e proteção contra vazamento de chaves.',
            chips: ['Linux Hardening', 'OpenSSH & Sandbox', 'Gitleaks Secret Scan', 'Zero Portas Expostas'],
            en: {
                category: 'Host Hardening, SSH & Sandboxing',
                title: 'Linux, OpenSSH & Gitleaks',
                quote: 'Linux instance hardening, isolated VM execution over SSH, and continuous protection against leaked keys.',
                chips: ['Linux Hardening', 'OpenSSH & Sandbox', 'Gitleaks Secret Scan', 'Zero Exposed Ports']
            },
            icon: 'linux'
        },
        {
            id: 'awsai', key: 'V', code: 'KeyV', label: 'AWS AI',
            color: '#38BDF8', capColor: '#1E293B',
            category: 'Certificação Oficial • Amazon Web Services',
            title: 'AWS Certified AI Practitioner',
            quote: 'Certificação oficial AIF-C01: segurança, governança responsável e arquiteturas de IA Generativa na AWS.',
            chips: ['AWS Certified (AIF-C01)', 'Amazon Bedrock & GenAI', 'Segurança de Modelos', 'IA Responsável'],
            en: {
                category: 'Official Certification • Amazon Web Services',
                title: 'AWS Certified AI Practitioner',
                quote: 'Official AIF-C01 credential: AI security, responsible governance, and Generative AI architectures on AWS.',
                chips: ['AWS Certified (AIF-C01)', 'Amazon Bedrock & GenAI', 'Model Security', 'Responsible AI']
            },
            icon: 'awsAiCert'
        },
        {
            id: 'cllmsp', key: 'B', code: 'KeyB', label: 'CLLMSP',
            color: '#EF4444', capColor: '#3B1219',
            category: 'Certificação Oficial • Red Team Leaders',
            title: 'CLLMSP — LLM & MCP Security',
            quote: 'Blindando agentes de IA e servidores MCP contra prompt injection, tool poisoning e riscos do OWASP LLM Top 10.',
            chips: ['Certificado CLLMSP', 'Segurança de MCP', 'OWASP Top 10 for LLMs', 'Prompt Injection & Agentes'],
            en: {
                category: 'Official Certification • Red Team Leaders',
                title: 'CLLMSP — LLM & MCP Security',
                quote: 'Hardening AI agents and MCP servers against prompt injection, tool poisoning, and OWASP LLM Top 10 risks.',
                chips: ['CLLMSP Certified', 'MCP Security', 'OWASP Top 10 for LLMs', 'Prompt Injection & Agents']
            },
            icon: 'cllmsp'
        }
    ];

    const PROJECT_DETAILS = {
        zerotrust: {
            badge: '★ Destaque • Zero-Trust AWS & Terraform',
            title: 'Arquitetura Zero-Trust na AWS (Finance App)',
            desc: 'Arquitetura Zero-Trust provisionada em Terraform (>= 1.5.0) para uma aplicação financeira Flask/Waitress endurecida: rede privada com 0 Inbound Security Group, acesso exclusivo via Tailscale HTTPS, deploy SSH-less com SSM + KMS, backups automáticos via S3 VPC Endpoint e guardrails IAM/FinOps.',
            bullets: [
                'Rede Privada & Zero-Inbound: VPC 10.42.0.0/24 com sub-redes pública e privada, modo toggleável use_private_nat (NAT GW + EC2 sem IP público ou modo FinOps sem NAT), Security Group sem nenhuma regra de ingress, EC2 t4g.nano AL2023 ARM64 (IMDSv2 obrigatório, hop_limit=1, EBS gp3 8GB criptografado) e acesso exclusivamente por Tailscale HTTPS.',
                'Deploy SSH-less, Backups & IAM Guardrails: Publicação via S3 SSE-AES256 + SSM AWS-RunShellScript com 4 parâmetros SecureString (KMS alias/aws/ssm), S3 Gateway VPC Endpoint com bucket privado (Block Public Access, versioning, SSE-AES256, lifecycle 30d), backup atômico SQLite+gzip via systemd timer (03:00 UTC), política deployer com IAM Explicit Deny (bloqueando AuthorizeSecurityGroupIngress e instâncias fora de t4g.nano/t3.micro) e AWS Budgets ($5/mês).',
                'Hardening de Container & Aplicação: Docker python:3.12-slim com usuário não-root (appuser UID 1000), read_only: true, cap_drop: [ALL], no-new-privileges, tmpfs noexec/nosuid, mem_limit 256m e bind apenas em 127.0.0.1:5000; autenticação PBKDF2-SHA256 (600k iterações), hmac.compare_digest, LoginRateLimiter (6 falhas / 5 min) e 19 testes unitários.'
            ],
            en: {
                badge: '★ Featured • Zero-Trust AWS & Terraform',
                title: 'Zero-Trust AWS Architecture (Finance App)',
                desc: 'Zero-Trust architecture provisioned in Terraform (>= 1.5.0) for a hardened Flask/Waitress finance app: private network with a 0-Inbound Security Group, Tailscale HTTPS-only access, SSH-less deploy via SSM + KMS, automated backups over S3 VPC Endpoint, and IAM/FinOps guardrails.',
                bullets: [
                    'Private Network & Zero-Inbound: VPC 10.42.0.0/24 with public and private subnets, toggleable use_private_nat (NAT GW + zero public IP EC2 or FinOps no-NAT mode), Security Group with zero ingress rules, t4g.nano AL2023 ARM64 EC2 (IMDSv2 enforced, hop_limit=1, encrypted 8GB gp3 EBS), and Tailscale HTTPS-only access.',
                    'SSH-less Deploy, Backups & IAM Guardrails: Deployment via S3 SSE-AES256 + SSM AWS-RunShellScript using 4 SecureString params (KMS alias/aws/ssm), S3 Gateway VPC Endpoint to a private bucket (Block Public Access, versioning, SSE-AES256, 30d lifecycle), atomic SQLite+gzip backup via systemd timer (03:00 UTC), least-privilege deployer policy with Explicit Deny (blocking AuthorizeSecurityGroupIngress and instances outside t4g.nano/t3.micro), and AWS Budgets ($5/mo).',
                    'Container & App Hardening: Hardened python:3.12-slim Docker container running non-root (appuser UID 1000), read_only: true, cap_drop: [ALL], no-new-privileges, noexec/nosuid tmpfs, 256m mem_limit, and 127.0.0.1:5000 bind; PBKDF2-SHA256 (600k iters), hmac.compare_digest, LoginRateLimiter (6 fails / 5 min), and 19 unit tests.'
                ]
            },
            tags: ['Terraform', 'Zero-Trust', 'Tailscale HTTPS', 'SSM + KMS', 'S3 VPC Endpoint', 'IAM Explicit Deny', 'Docker Hardened', 'FinOps', 'Python'],
            url: 'https://github.com/cesarscifoni/aws-zerotrust-finance-app'
        },
        aws: {
            badge: 'Segurança Cloud & Hardening IaC',
            title: 'AWS Secure Baseline',
            desc: 'Arquitetura modular em Terraform para hardening automatizado de contas AWS, aplicando na prática os controles fundamentais do CIS AWS Foundations Benchmark v1.2 e do AWS Foundational Security Best Practices (FSBP).',
            bullets: [
                'Auditoria & Compliance: CloudTrail multi-region com validação de integridade em S3 criptografado e AWS Config com 6 regras ativas (bloqueio de SSH/RDP expostos, MFA em root, EBS encryption e S3 privado).',
                'Detecção & Resposta: Amazon GuardDuty integrado ao EventBridge e SNS para alertas imediatos de findings críticos, além do AWS Security Hub habilitado.',
                'Governança & IAM Baseline: Política de senha forte (14+ caracteres, rotação em 90 dias), bloqueio de acesso público ao S3 em nível de conta, Region Lockdown via IAM Policy e alertas de orçamento (AWS Budgets).'
            ],
            en: {
                badge: 'Cloud Security & IaC Hardening',
                title: 'AWS Secure Baseline',
                desc: 'Modular Terraform architecture for automated AWS account hardening, enforcing core controls from the CIS AWS Foundations Benchmark v1.2 and AWS Foundational Security Best Practices (FSBP).',
                bullets: [
                    'Audit & Compliance: Multi-region CloudTrail with log file integrity validation in encrypted S3 and AWS Config with 6 active rules (blocking exposed SSH/RDP, root MFA, EBS encryption, and private S3).',
                    'Detection & Response: Amazon GuardDuty integrated with EventBridge and SNS for instant critical finding alerts, alongside AWS Security Hub.',
                    'Governance & IAM Baseline: Strong IAM password policy (14+ chars, 90-day rotation), account-level S3 Block Public Access, Region Lockdown via IAM Policy, and AWS Budgets alerts.'
                ]
            },
            tags: ['Terraform (HCL)', 'AWS Security Hub', 'GuardDuty', 'AWS Config', 'CloudTrail', 'IAM & KMS', 'CIS Benchmark'],
            url: 'https://github.com/cesarscifoni/aws-secure-baseline'
        },
        pipeline: {
            badge: 'DevSecOps & CI/CD Shift-Left',
            title: 'Pipeline CI/CD com Security Gates',
            desc: 'Esteira DevSecOps aplicando o conceito de Shift-Left Security: verificações automatizadas rodam em paralelo a cada push e bloqueiam imediatamente o deploy caso qualquer camada detecte falhas.',
            bullets: [
                'Secret Scanning (Gitleaks): Inspeção contínua de todo o histórico de commits para impedir vazamento de chaves AWS, tokens, senhas ou certificados privados.',
                'IaC Static Analysis (Checkov): Validação estática de recursos Terraform contra políticas CIS (garantindo KMS encryption, versioning, access logging e replicação cross-region no S3).',
                'Container Vulnerability Scan (Trivy): Varredura automatizada de imagens Docker bloqueando builds com CVEs críticas ou altas que possuam correção disponível.'
            ],
            en: {
                badge: 'DevSecOps & Shift-Left CI/CD',
                title: 'CI/CD Pipeline with Security Gates',
                desc: 'DevSecOps workflow applying Shift-Left Security: automated checks run in parallel on every push and immediately block deployment if any security layer detects flaws.',
                bullets: [
                    'Secret Scanning (Gitleaks): Continuous inspection of full commit history to prevent leaks of AWS keys, tokens, passwords, or private certificates.',
                    'IaC Static Analysis (Checkov): Static validation of Terraform resources against CIS policies (enforcing KMS encryption, versioning, access logging, and cross-region S3 replication).',
                    'Container Vulnerability Scan (Trivy): Automated Docker image scanning blocking builds containing fixable Critical or High CVEs.'
                ]
            },
            tags: ['GitHub Actions', 'Gitleaks', 'Checkov', 'Trivy', 'Terraform', 'Docker', 'AWS KMS & S3'],
            url: 'https://github.com/cesarscifoni/pipeline-security-gates'
        },
        mcp: {
            badge: 'Segurança de IA & Execução Isolada',
            title: 'AI Linux VM Terminal (MCP Server)',
            desc: 'Servidor Model Context Protocol (MCP) independente em Python que permite a agentes de IA operarem uma máquina virtual Linux no VirtualBox via OpenSSH dentro de uma sandbox isolada.',
            bullets: [
                'Isolamento Estrito do Host: Garante que comandos Linux executados por agentes de IA rodem isolados na VM via NAT Port Forwarding, protegendo o sistema operacional hospedeiro.',
                'Controles de Segurança Ativos: Validação de tamanho máximo de payload, timeouts de execução, truncamento seguro de saídas e zero credenciais ou caminhos hardcoded.',
                'Ferramentas MCP Nativas: Disponibiliza vm_status, vm_start (boot headless com verificação ativa de SSH) e vm_terminal com sessão persistente.'
            ],
            en: {
                badge: 'AI Security & Sandboxed Execution',
                title: 'AI Linux VM Terminal (MCP Server)',
                desc: 'Standalone Python Model Context Protocol (MCP) server enabling AI agents to operate a VirtualBox Linux VM over OpenSSH inside an isolated sandbox.',
                bullets: [
                    'Strict Host Isolation: Ensures Linux commands executed by AI agents run isolated inside the guest VM via NAT Port Forwarding, protecting the host OS.',
                    'Active Security Controls: Maximum payload size validation, execution timeouts, safe output truncation, and zero hardcoded credentials or paths.',
                    'Native MCP Tools: Exposes vm_status, vm_start (headless boot with active SSH readiness probe), and persistent session vm_terminal.'
                ]
            },
            tags: ['Python', 'MCP (JSON-RPC 2.0)', 'OpenSSH', 'VirtualBox', 'Linux Sandbox'],
            url: 'https://github.com/cesarscifoni/ai-linux-vm-terminal'
        }
    };

    const I18N = {
        pt: {
            metaTitle: 'César Grazina Scifoni | Cloud Security Engineer & AI Security — AWS, Azure, GCP & OCI',
            metaDesc: 'Portfólio interativo 3D de César Grazina Scifoni — Cloud Security Engineer (AWS, Azure, GCP e OCI), CSPM, Security Guardrails, Zero-Trust, Automações com IA/ML e Segurança de LLM/MCP.',
            langSwitchAria: 'Mudar idioma para Inglês (Switch to English)',
            soundToggleAria: 'Alternar som mecânico das teclas',
            soundOn: 'Clique 3D',
            soundOff: 'Mudo',
            keyWord: 'Tecla',
            text: {
                'nav.skills': 'Skills',
                'nav.about': 'Trajetória',
                'nav.projects': 'Projetos',
                'nav.socials': 'Redes',
                'navMob.skills': 'Skills 3D',
                'navMob.about': 'Trajetória & Certificações',
                'navMob.projects': 'Projetos',
                'navMob.socials': 'Redes',
                'hero.status': 'Cloud Security Engineer @ RD Saúde • AWS, Azure, GCP & OCI',
                'hero.kicker': 'Olá, eu sou',
                'hero.role': 'Cloud Security Engineer | AI / ML Security | CSPM & Guardrails',
                'hero.ctaProjects': 'Explorar Projetos',
                'hero.ctaKeyboard': 'Testar Teclado 3D ⌨️',
                'skills.heading': 'SKILLS',
                'skills.hint': '(dica: toque ou passe o mouse nas teclas 3D — ou use seu teclado físico)',
                'about.heading': 'TRAJETÓRIA',
                'about.hint': 'Segurança Multicloud orientada a postura (CSPM), guardrails e engenharia automatizada',
                'about.tl1Badge': 'Atual • Nov 2026 – Presente',
                'about.tl1Title': 'Analista Pleno de Cibersegurança (Cloud Security)',
                'about.tl1Desc': 'Evolução de Estagiário em Cibersegurança (Jul 2025 – Nov 2026) para Analista Pleno na RD Saúde: engenharia Multicloud (AWS, Azure, GCP e OCI), CSPM, guardrails preventivos e detetivos, IAM e rede (EKS, ECS, EC2, S3), conformidade CIS Benchmarks e automações com IaC e IA/ML.',
                'about.tl2Badge': 'Certificações',
                'about.tl2Title': 'AWS Certified AI Practitioner & CLLMSP',
                'about.tl3Badge': '2025 – 2026 • Concluído',
                'about.tl3Title': 'Tecnólogo em Segurança da Informação',
                'about.tl3Desc': 'Graduação focada em defesa cibernética, segurança em nuvem, criptografia, segurança de redes e arquitetura segura.',
                'about.tl4Badge': '2022 – 2024 • Concluído',
                'about.tl4Title': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
                'about.tl4Desc': 'Base sólida em engenharia de software, Python, automação e ciclo de desenvolvimento seguro • Formação complementar em Data Science com Python, Networking Essentials e Mecatrônica (ETEC Jorge Street, 2019–2021).',
                'projects.heading': 'PROJETOS',
                'projects.hint': 'Laboratórios práticos de Cloud Security, DevSecOps e Isolamento de Agentes de IA',
                'projects.p0Badge': '★ Destaque • Zero-Trust AWS',
                'projects.p0Title': 'Arquitetura Zero-Trust na AWS (Finance App)',
                'projects.p1Badge': 'Segurança Cloud & IaC',
                'projects.p1Title': 'AWS Secure Baseline',
                'projects.p2Badge': 'DevSecOps & Shift-Left',
                'projects.p2Title': 'Pipeline CI/CD com Security Gates',
                'projects.p3Badge': 'Segurança de IA & Sandbox',
                'projects.p3Title': 'AI Linux VM Terminal (MCP Server)',
                'projects.archBtn': 'Ver Arquitetura →',
                'socials.heading': 'CONECTE-SE',
                'socials.hint': 'Acompanhe meus projetos ou conecte-se comigo diretamente nas redes',
                'socials.linkedinKicker': 'Rede Profissional',
                'socials.githubKicker': 'Repositórios & Código',
                'footer.copy': '© 2026 César Grazina Scifoni • Construído com foco em segurança e WebGL 3D.',
                'modal.repoBtn': 'Abrir Repositório no GitHub ↗'
            },
            aria: {
                'nav.homeAria': 'Início',
                'nav.mainAria': 'Navegação principal',
                'nav.githubAria': 'Perfil no GitHub',
                'nav.mobileBtnAria': 'Alternar menu de navegação',
                'nav.mobileDrawerAria': 'Menu mobile',
                'hero.scrollAria': 'Rolar para habilidades',
                'skills.quickAria': 'Atalhos rápidos de habilidades',
                'modal.closeAria': 'Fechar janela'
            },
            rich: {
                'hero.summary': [
                    'Atuando como ', ['b', 'Cloud Security Engineer'], ' em ecossistemas ', ['b', 'Multicloud (AWS, Azure, GCP e OCI)'],
                    ', com foco em postura de segurança (', ['b', 'CSPM'], '), implementação de ', ['b', 'guardrails'],
                    ' preventivos/detetivos, ', ['b', 'Security as Code (Terraform, CloudFormation)'], ' e ',
                    ['b', 'automações com Python e IA/ML'], ' — certificado ',
                    ['b', 'AWS Certified AI Practitioner'], ' e ', ['b', 'CLLMSP (LLM & MCP Security)'], '.'
                ],
                'about.p1': [
                    'Atualmente atuo como ', ['b', 'Analista Pleno de Cibersegurança (Cloud Security Engineer) na RD Saúde'], ' em ambiente ',
                    ['b', 'Multicloud (AWS, Azure, GCP e OCI)'], ', trabalhando com postura de segurança (',
                    ['b', 'CSPM'], '), ', ['b', 'guardrails preventivos e detetivos'],
                    ', IAM e guardrails de rede (', ['b', 'EKS, ECS, EC2 e S3'], '), IaC (',
                    ['b', 'Terraform e CloudFormation'], ') e conformidade com ', ['b', 'CIS Benchmarks'], '.'
                ],
                'about.p2': [
                    'Também atuo na interseção entre ', ['b', 'Segurança em Nuvem e Segurança de IA/ML & Agentes'],
                    ': possuo as certificações ', ['b', 'AWS Certified AI Practitioner (AIF-C01)'], ' e ',
                    ['b', 'Certified LLM Security Professional (CLLMSP — Red Team Leaders)'],
                    ', aplicando defesas práticas para arquiteturas de IA, ', ['b', 'segurança de MCP (Model Context Protocol)'],
                    ', mitigação de ', ['i', 'prompt injection'], '/', ['i', 'tool poisoning'], ', ',
                    ['i', 'OWASP Top 10 for LLMs'], ' e ', ['b', 'automações orientadas por IA'], '.'
                ],
                'about.p3': [
                    'Sou graduado em ', ['b', 'Segurança da Informação'], ' e em ',
                    ['b', 'Análise e Desenvolvimento de Sistemas'], ' pela FATEC São Caetano do Sul (com base técnica anterior em Mecatrônica pela ETEC Jorge Street), unindo código (',
                    ['b', 'Terraform, CloudFormation, Python e CI/CD'], ') à engenharia de segurança multicloud.'
                ],
                'about.tl2Desc': [
                    ['b', 'AWS Certified AI Practitioner (AIF-C01)'], ' • ', ['b', 'Certified LLM Security Professional (CLLMSP)'],
                    ' pela Red Team Leaders • ', ['b', 'AWS Security Fundamentals (2nd Ed.)'],
                    ' — foco em Segurança de MCP, Agentes de IA, Prompt Injection e OWASP LLM Top 10.'
                ],
                'projects.p0Desc': [
                    'Arquitetura ', ['b', 'Zero-Trust na AWS em Terraform'], ': ',
                    ['b', '0 Inbound Security Group'], ', EC2 privada ARM64 com ', ['b', 'Tailscale HTTPS'],
                    ', deploy SSH-less via ', ['b', 'SSM + KMS'], ', S3 VPC Endpoint, ',
                    ['b', 'IAM Explicit Deny'], ', Docker hardened (read-only, non-root) e FinOps.'
                ],
                'projects.p1Desc': [
                    'Arquitetura modular em ', ['b', 'Terraform'], ' para hardening automatizado de contas AWS, implementando controles do ',
                    ['b', 'CIS AWS Foundations Benchmark v1.2'], ' e ', ['b', 'AWS FSBP'], '.'
                ],
                'projects.p2Desc': [
                    'Esteira DevSecOps aplicando ', ['b', 'Shift-Left Security'],
                    ': scanners paralelos no GitHub Actions inspecionam segredos, IaC e containers, bloqueando deploys vulneráveis.'
                ],
                'projects.p3Desc': [
                    'Servidor ', ['b', 'Model Context Protocol'],
                    ' em Python que isola comandos executados por agentes de IA em uma sandbox VM Linux via VirtualBox e OpenSSH.'
                ]
            }
        },
        en: {
            metaTitle: 'César Grazina Scifoni | Cloud Security Engineer & AI Security — AWS, Azure, GCP & OCI',
            metaDesc: 'Interactive 3D portfolio of César Grazina Scifoni — Cloud Security Engineer (AWS, Azure, GCP & OCI), CSPM, Security Guardrails, Zero-Trust, AI/ML Automation & LLM/MCP Security.',
            langSwitchAria: 'Switch language to Portuguese (Mudar para Português)',
            soundToggleAria: 'Toggle 3D mechanical key sound',
            soundOn: '3D Click',
            soundOff: 'Muted',
            keyWord: 'Key',
            text: {
                'nav.skills': 'Skills',
                'nav.about': 'Journey',
                'nav.projects': 'Projects',
                'nav.socials': 'Connect',
                'navMob.skills': '3D Skills',
                'navMob.about': 'Journey & Certifications',
                'navMob.projects': 'Projects',
                'navMob.socials': 'Connect',
                'hero.status': 'Cloud Security Engineer @ RD Saúde • AWS, Azure, GCP & OCI',
                'hero.kicker': 'Hi, I am',
                'hero.role': 'Cloud Security Engineer | AI / ML Security | CSPM & Guardrails',
                'hero.ctaProjects': 'Explore Projects',
                'hero.ctaKeyboard': 'Try 3D Keyboard ⌨️',
                'skills.heading': 'SKILLS',
                'skills.hint': '(hint: tap or hover over the 3D keys — or press keys on your physical keyboard)',
                'about.heading': 'JOURNEY',
                'about.hint': 'Posture-driven Multicloud Security (CSPM), guardrails, and automated security engineering',
                'about.tl1Badge': 'Current • Nov 2026 – Present',
                'about.tl1Title': 'Mid-Level Cybersecurity Analyst (Cloud Security Engineer)',
                'about.tl1Desc': 'Promoted from Cybersecurity Intern (Jul 2025 – Nov 2026) to Mid-Level Analyst at RD Saúde: Multicloud engineering (AWS, Azure, GCP & OCI), CSPM, preventive and detective guardrails, IAM and network security (EKS, ECS, EC2, S3), CIS Benchmarks compliance, and IaC & AI/ML automation.',
                'about.tl2Badge': 'Certifications',
                'about.tl2Title': 'AWS Certified AI Practitioner & CLLMSP',
                'about.tl3Badge': '2025 – 2026 • Completed',
                'about.tl3Title': 'Higher Technology Degree (CST) in Information Security',
                'about.tl3Desc': 'Undergraduate technology degree focused on cyber defense, cloud security, cryptography, network security, and secure architecture.',
                'about.tl4Badge': '2022 – 2024 • Completed',
                'about.tl4Title': 'Higher Technology Degree (CST) in Systems Analysis & Development',
                'about.tl4Desc': 'Solid foundation in software engineering, Python, automation, and secure SDLC • Additional training in Python for Data Science, Networking Essentials, and Mechatronics (ETEC Jorge Street, 2019–2021).',
                'projects.heading': 'PROJECTS',
                'projects.hint': 'Hands-on labs in Cloud Security, DevSecOps, and AI Agent Sandboxing',
                'projects.p0Badge': '★ Featured • Zero-Trust AWS',
                'projects.p0Title': 'Zero-Trust AWS Architecture (Finance App)',
                'projects.p1Badge': 'Cloud Security & IaC',
                'projects.p1Title': 'AWS Secure Baseline',
                'projects.p2Badge': 'DevSecOps & Shift-Left',
                'projects.p2Title': 'CI/CD Pipeline with Security Gates',
                'projects.p3Badge': 'AI Security & Sandboxing',
                'projects.p3Title': 'AI Linux VM Terminal (MCP Server)',
                'projects.archBtn': 'View Architecture →',
                'socials.heading': 'LET\'S CONNECT',
                'socials.hint': 'Follow my security labs or connect with me directly on social networks',
                'socials.linkedinKicker': 'Professional Network',
                'socials.githubKicker': 'Repositories & Code',
                'footer.copy': '© 2026 César Grazina Scifoni • Built with a security-first mindset & 3D WebGL.',
                'modal.repoBtn': 'Open Repository on GitHub ↗'
            },
            aria: {
                'nav.homeAria': 'Home',
                'nav.mainAria': 'Main navigation',
                'nav.githubAria': 'GitHub Profile',
                'nav.mobileBtnAria': 'Toggle navigation menu',
                'nav.mobileDrawerAria': 'Mobile menu',
                'hero.scrollAria': 'Scroll to skills',
                'skills.quickAria': 'Quick skill shortcuts',
                'modal.closeAria': 'Close modal'
            },
            rich: {
                'hero.summary': [
                    'Working as a ', ['b', 'Cloud Security Engineer'], ' across ', ['b', 'Multicloud ecosystems (AWS, Azure, GCP & OCI)'],
                    ', focused on posture management (', ['b', 'CSPM'], '), preventive & detective ', ['b', 'guardrails'],
                    ', ', ['b', 'Security as Code (Terraform, CloudFormation)'], ', and ',
                    ['b', 'Python & AI/ML automation'], ' — ',
                    ['b', 'AWS Certified AI Practitioner'], ' & ', ['b', 'CLLMSP (LLM & MCP Security)'], ' certified.'
                ],
                'about.p1': [
                    'I currently work as a ', ['b', 'Mid-Level Cybersecurity Analyst (Cloud Security Engineer) at RD Saúde'], ' across a ',
                    ['b', 'Multicloud environment (AWS, Azure, GCP & OCI)'], ', focusing on posture management (',
                    ['b', 'CSPM'], '), ', ['b', 'preventive and detective guardrails'],
                    ', IAM and network guardrails (', ['b', 'EKS, ECS, EC2 & S3'], '), IaC (',
                    ['b', 'Terraform & CloudFormation'], '), and compliance with ', ['b', 'CIS Benchmarks'], '.'
                ],
                'about.p2': [
                    'I also focus on the intersection of ', ['b', 'Cloud Security and AI/ML & Agent Security'],
                    ': I hold the ', ['b', 'AWS Certified AI Practitioner (AIF-C01)'], ' and ',
                    ['b', 'Certified LLM Security Professional (CLLMSP — Red Team Leaders)'],
                    ' certifications, applying practical defenses for AI architectures, ', ['b', 'MCP (Model Context Protocol) security'],
                    ', ', ['i', 'prompt injection'], '/', ['i', 'tool poisoning'], ' mitigation, the ',
                    ['i', 'OWASP Top 10 for LLMs'], ', and ', ['b', 'AI-driven automation'], '.'
                ],
                'about.p3': [
                    'I hold Higher Technology Degrees (CST) in ', ['b', 'Information Security'], ' and ',
                    ['b', 'Systems Analysis and Development'], ' from FATEC São Caetano do Sul (with a prior technical background in Mechatronics from ETEC Jorge Street), bridging code (',
                    ['b', 'Terraform, CloudFormation, Python & CI/CD'], ') with multicloud security engineering.'
                ],
                'about.tl2Desc': [
                    ['b', 'AWS Certified AI Practitioner (AIF-C01)'], ' • ', ['b', 'Certified LLM Security Professional (CLLMSP)'],
                    ' by Red Team Leaders • ', ['b', 'AWS Security Fundamentals (2nd Ed.)'],
                    ' — focused on MCP Security, AI Agents, Prompt Injection, and OWASP LLM Top 10.'
                ],
                'projects.p0Desc': [
                    ['b', 'Zero-Trust AWS architecture in Terraform'], ': ',
                    ['b', '0-Inbound Security Group'], ', private ARM64 EC2 with ', ['b', 'Tailscale HTTPS'],
                    ', SSH-less deploy via ', ['b', 'SSM + KMS'], ', S3 VPC Endpoint, ',
                    ['b', 'IAM Explicit Deny'], ', hardened Docker (read-only, non-root), and FinOps.'
                ],
                'projects.p1Desc': [
                    'Modular ', ['b', 'Terraform'], ' architecture for automated AWS account hardening, implementing controls from the ',
                    ['b', 'CIS AWS Foundations Benchmark v1.2'], ' and ', ['b', 'AWS FSBP'], '.'
                ],
                'projects.p2Desc': [
                    'DevSecOps pipeline enforcing ', ['b', 'Shift-Left Security'],
                    ': parallel GitHub Actions scanners inspect secrets, IaC, and containers, blocking vulnerable deployments.'
                ],
                'projects.p3Desc': [
                    'Python ', ['b', 'Model Context Protocol'],
                    ' server that confines AI agent command execution to an isolated Linux VM via VirtualBox and OpenSSH.'
                ]
            }
        }
    };

    function deepFreeze(obj) {
        if (!obj || typeof obj !== 'object' || Object.isFrozen(obj)) return obj;
        Object.freeze(obj);
        Object.keys(obj).forEach(k => deepFreeze(obj[k]));
        return obj;
    }

    // Runtime immutability guard against prototype/object tampering
    deepFreeze(SVG_ICONS);
    deepFreeze(SKILLS);
    deepFreeze(PROJECT_DETAILS);
    deepFreeze(I18N);

    let currentLang = 'pt';
    try {
        const savedLang = window.localStorage.getItem('cgs_lang');
        if (savedLang === 'en' || savedLang === 'pt') {
            currentLang = savedLang;
        }
    } catch (_) {}

    function getSkillLocale(sk) {
        return (currentLang === 'en' && sk.en) ? sk.en : sk;
    }

    function getProjectLocale(data) {
        return (currentLang === 'en' && data.en) ? data.en : data;
    }

    function renderRichSegments(container, segments) {
        if (!container || !Array.isArray(segments)) return;
        const frag = document.createDocumentFragment();
        segments.forEach(seg => {
            if (typeof seg === 'string') {
                frag.appendChild(document.createTextNode(seg));
            } else if (Array.isArray(seg) && seg.length === 2) {
                const tag = seg[0] === 'b' ? 'strong' : (seg[0] === 'i' ? 'em' : null);
                if (tag) {
                    const el = document.createElement(tag);
                    el.textContent = seg[1];
                    frag.appendChild(el);
                } else {
                    frag.appendChild(document.createTextNode(seg[1]));
                }
            }
        });
        container.replaceChildren(frag);
    }

    // ==================== 3. WEB AUDIO MECHANICAL SWITCH SYNTHESIZER ====================
    let audioCtx = null;
    let soundEnabled = true;

    function ensureAudio() {
        if (!soundEnabled) return null;
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function playKeySound(intensity = 1.0) {
        if (!soundEnabled) return;
        const ctx = ensureAudio();
        if (!ctx || ctx.state !== 'running') return;

        const now = ctx.currentTime;

        // 1) Tactile switch leaf click (filtered short noise burst)
        const bufferSize = Math.floor(ctx.sampleRate * 0.018);
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            output[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.28));
        }
        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;

        const bandpass = ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.setValueAtTime(1950, now);
        bandpass.Q.setValueAtTime(2.2, now);

        const clickGain = ctx.createGain();
        clickGain.gain.setValueAtTime(0.16 * intensity, now);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.018);

        whiteNoise.connect(bandpass);
        bandpass.connect(clickGain);
        clickGain.connect(ctx.destination);
        whiteNoise.start(now);

        // 2) Warm PBT keycap "thock" body resonance
        const osc = ctx.createOscillator();
        const thockGain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(175, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.042);

        thockGain.gain.setValueAtTime(0.22 * intensity, now);
        thockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

        osc.connect(thockGain);
        thockGain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.048);
    }

    const soundToggleBtn = document.getElementById('sound-toggle');
    const soundIcon = document.getElementById('sound-icon');
    const soundLabel = document.getElementById('sound-label');

    function syncSoundButtonLabels() {
        const dict = I18N[currentLang];
        if (soundLabel) {
            soundLabel.textContent = soundEnabled ? dict.soundOn : dict.soundOff;
        }
        if (soundToggleBtn) {
            soundToggleBtn.title = dict.soundToggleAria;
            soundToggleBtn.setAttribute('aria-label', dict.soundToggleAria);
        }
    }

    if (soundToggleBtn) {
        soundToggleBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
            syncSoundButtonLabels();
            soundToggleBtn.classList.toggle('muted', !soundEnabled);
            if (soundEnabled) playKeySound(0.9);
        });
    }

    // ==================== 4. COSMIC STARFIELD CANVAS ====================
    const starsCanvas = document.getElementById('stars-canvas');
    const sCtx = starsCanvas.getContext('2d');
    let stars = [];

    function resizeStars() {
        starsCanvas.width = window.innerWidth;
        starsCanvas.height = window.innerHeight;
        const count = Math.min(150, Math.floor((window.innerWidth * window.innerHeight) / 11000));
        stars = Array.from({ length: count }, () => ({
            x: Math.random() * starsCanvas.width,
            y: Math.random() * starsCanvas.height,
            r: Math.random() * 1.4 + 0.3,
            alpha: Math.random() * 0.65 + 0.15,
            speed: Math.random() * 0.22 + 0.04,
            phase: Math.random() * Math.PI * 2
        }));
    }
    resizeStars();

    function renderStars(time) {
        sCtx.clearRect(0, 0, starsCanvas.width, starsCanvas.height);
        for (const st of stars) {
            st.y -= st.speed;
            if (st.y < -4) {
                st.y = starsCanvas.height + 4;
                st.x = Math.random() * starsCanvas.width;
            }
            const a = st.alpha * (0.65 + 0.35 * Math.sin(time * 0.002 + st.phase));
            sCtx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(3)})`;
            sCtx.beginPath();
            sCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            sCtx.fill();
        }
    }

    // ==================== 5. HIGH-DPI OFFICIAL SVG KEYCAP TEXTURE GENERATOR ====================
    function shadeHex(hex, factor) {
        const clean = hex.replace('#', '');
        const num = parseInt(clean, 16);
        const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) * factor)));
        const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) * factor)));
        const b = Math.min(255, Math.max(0, Math.round((num & 255) * factor)));
        return `rgb(${r}, ${g}, ${b})`;
    }

    function hexToRgba(hex, alpha) {
        const clean = hex.replace('#', '');
        const num = parseInt(clean, 16);
        return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
    }

    const legendRefreshCallbacks = [];

    function createKeycapLegendTexture(skill, maxAnisotropy) {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        const tex = new THREE.CanvasTexture(canvas);
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = maxAnisotropy;

        const dishBase = skill.capColor || skill.color;
        let loadedImg = null;

        function paintSurface() {
            ctx.clearRect(0, 0, 512, 512);

            // Solid matte recessed PBT dish (blocks 100% of specular glare behind logos & text)
            const r = 82;
            ctx.beginPath();
            ctx.moveTo(r, 12);
            ctx.lineTo(512 - r, 12);
            ctx.quadraticCurveTo(500, 12, 500, r);
            ctx.lineTo(500, 512 - r);
            ctx.quadraticCurveTo(500, 500, 512 - r, 500);
            ctx.lineTo(r, 500);
            ctx.quadraticCurveTo(12, 500, 12, 512 - r);
            ctx.lineTo(12, r);
            ctx.quadraticCurveTo(12, 12, r, 12);
            ctx.closePath();

            const dishGrad = ctx.createLinearGradient(0, 0, 512, 512);
            dishGrad.addColorStop(0, shadeHex(dishBase, 0.96));
            dishGrad.addColorStop(1, shadeHex(dishBase, 0.66));
            ctx.fillStyle = dishGrad;
            ctx.fill();

            // Subtle colored rim accent matching switch LED
            ctx.lineWidth = 7;
            ctx.strokeStyle = hexToRgba(skill.color, 0.42);
            ctx.stroke();

            // Top-left physical keyboard shortcut hint
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
            ctx.shadowBlur = 8;
            ctx.shadowOffsetY = 3;
            ctx.font = '700 42px "JetBrains Mono", monospace';
            ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(skill.key, 46, 36);
            ctx.restore();

            // Official crisp service/cloud SVG icon in center
            if (loadedImg) {
                ctx.save();
                ctx.shadowColor = 'rgba(0, 0, 0, 0.58)';
                ctx.shadowBlur = 12;
                ctx.shadowOffsetY = 5;
                ctx.drawImage(loadedImg, 146, 108, 220, 220);
                ctx.restore();
            }

            // Bottom bold high-contrast label with dark anti-glare outline + crisp white fill
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetY = 4;
            const fontSize = skill.label.length >= 6 ? 52 : (skill.label.length === 5 ? 58 : 66);
            ctx.font = `800 ${fontSize}px "Space Grotesk", sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'bottom';
            ctx.lineJoin = 'round';
            ctx.lineWidth = 10;
            ctx.strokeStyle = 'rgba(0, 0, 0, 0.62)';
            ctx.strokeText(skill.label, 256, 462);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(skill.label, 256, 462);
            ctx.restore();

            tex.needsUpdate = true;
        }

        // Initial synchronous paint so frame 0 has dish + typography ready
        paintSurface();

        // Decode inline SVG data URI (zero network / zero file:// CORS tainting)
        const svgMarkup = SVG_ICONS[skill.icon];
        if (svgMarkup) {
            const img = new Image();
            img.onload = () => {
                loadedImg = img;
                paintSurface();
            };
            img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgMarkup);
        }

        legendRefreshCallbacks.push(paintSurface);
        return tex;
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            legendRefreshCallbacks.forEach(fn => fn());
        }).catch(() => {});
    }

    // ==================== 6. THREE.JS 3D MECHANICAL KEYBOARD SCENE ====================
    const webglCanvas = document.getElementById('webgl-canvas');
    const renderer = new THREE.WebGLRenderer({
        canvas: webglCanvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 12.5);

    // Balanced Matte Studio Lighting (zero top-face specular blowout)
    const hemiLight = new THREE.HemisphereLight(0xe2e8f0, 0x090d16, 0.55);
    scene.add(hemiLight);

    const mainDirLight = new THREE.DirectionalLight(0xffffff, 0.95);
    mainDirLight.position.set(-5, 9, 3);
    scene.add(mainDirLight);

    const cyanRimLight = new THREE.DirectionalLight(0x38bdf8, 0.72);
    cyanRimLight.position.set(-8, 3, -6);
    scene.add(cyanRimLight);

    const violetRimLight = new THREE.DirectionalLight(0xa855f7, 0.55);
    violetRimLight.position.set(7, -5, -5);
    scene.add(violetRimLight);

    // Subtle under-switch glow (positioned underneath keycaps so it never washes out legends)
    const activeKeyLight = new THREE.PointLight(0xff9900, 0.95, 3.2);
    activeKeyLight.position.set(0, -0.22, 0);

    function makeRoundedRectShape(w, d, radius) {
        const shape = new THREE.Shape();
        const x = -w / 2;
        const y = -d / 2;
        shape.moveTo(x + radius, y);
        shape.lineTo(x + w - radius, y);
        shape.quadraticCurveTo(x + w, y, x + w, y + radius);
        shape.lineTo(x + w, y + d - radius);
        shape.quadraticCurveTo(x + w, y + d, x + w - radius, y + d);
        shape.lineTo(x + radius, y + d);
        shape.quadraticCurveTo(x, y + d, x, y + d - radius);
        shape.lineTo(x, y + radius);
        shape.quadraticCurveTo(x, y, x + radius, y);
        return shape;
    }

    function createSculptedKeycapGeometry() {
        const baseShape = makeRoundedRectShape(0.88, 0.88, 0.16);
        const extrudeSettings = {
            depth: 0.48,
            bevelEnabled: true,
            bevelThickness: 0.11,
            bevelSize: 0.09,
            bevelSegments: 6,
            curveSegments: 10
        };
        const geom = new THREE.ExtrudeGeometry(baseShape, extrudeSettings);
        geom.rotateX(-Math.PI / 2);
        geom.center();

        geom.computeBoundingBox();
        const minY = geom.boundingBox.min.y;
        const maxY = geom.boundingBox.max.y;
        const spanY = maxY - minY;

        const pos = geom.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const vx = pos.getX(i);
            const vy = pos.getY(i);
            const vz = pos.getZ(i);
            const t = (vy - minY) / spanY;
            const taper = 1.0 - 0.175 * Math.pow(t, 0.92);
            pos.setXYZ(i, vx * taper, vy, vz * taper);
        }
        pos.needsUpdate = true;
        geom.computeVertexNormals();
        geom.computeBoundingBox();
        return geom;
    }

    function createKeyboardChassisGeometry(w, d, h, radius) {
        const shape = makeRoundedRectShape(w, d, radius);
        const geom = new THREE.ExtrudeGeometry(shape, {
            depth: h,
            bevelEnabled: true,
            bevelThickness: 0.1,
            bevelSize: 0.1,
            bevelSegments: 5,
            curveSegments: 10
        });
        geom.rotateX(-Math.PI / 2);
        geom.center();
        geom.computeVertexNormals();
        return geom;
    }

    const keyboardRig = new THREE.Group();
    keyboardRig.rotation.order = 'YXZ';
    scene.add(keyboardRig);

    const keyboardModel = new THREE.Group();
    keyboardRig.add(keyboardModel);
    keyboardModel.add(activeKeyLight);

    const COLS = 5;
    const ROWS = 4;
    const SPACING = 1.18;

    // CNC Matte Dark Aluminum Base Case
    const chassisW = COLS * SPACING + 0.55;
    const chassisD = ROWS * SPACING + 0.55;
    const chassisGeom = createKeyboardChassisGeometry(chassisW, chassisD, 0.42, 0.34);
    const chassisMat = new THREE.MeshStandardMaterial({
        color: 0x0b0e17,
        roughness: 0.36,
        metalness: 0.78
    });
    const chassisMesh = new THREE.Mesh(chassisGeom, chassisMat);
    chassisMesh.position.y = -0.52;
    keyboardModel.add(chassisMesh);

    // Subtle dark switch plate inlay
    const plateGeom = new THREE.BoxGeometry(COLS * SPACING + 0.12, 0.08, ROWS * SPACING + 0.12);
    const plateMat = new THREE.MeshStandardMaterial({
        color: 0x05070c,
        roughness: 0.7,
        metalness: 0.3
    });
    const plateMesh = new THREE.Mesh(plateGeom, plateMat);
    plateMesh.position.y = -0.26;
    keyboardModel.add(plateMesh);

    // Build all 20 Sculpted Keycaps
    const sharedKeyGeom = createSculptedKeycapGeometry();
    const keyTopY = sharedKeyGeom.boundingBox.max.y;
    const legendGeom = new THREE.PlaneGeometry(0.76, 0.76);
    const switchStemGeom = new THREE.BoxGeometry(0.56, 0.22, 0.56);
    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    const keycapObjects = [];
    const pickableMeshes = [];

    SKILLS.forEach((skill, idx) => {
        const col = idx % COLS;
        const row = Math.floor(idx / COLS);
        const x = (col - (COLS - 1) / 2) * SPACING;
        const z = (row - (ROWS - 1) / 2) * SPACING;

        const keyGroup = new THREE.Group();
        keyGroup.position.set(x, 0, z);

        // Glowing RGB under-switch housing
        const stemMat = new THREE.MeshBasicMaterial({
            color: new THREE.Color(skill.color),
            transparent: true,
            opacity: 0.22
        });
        const stemMesh = new THREE.Mesh(switchStemGeom, stemMat);
        stemMesh.position.set(x, -0.22, z);
        keyboardModel.add(stemMesh);

        // Sculpted matte PBT keycap skirt (tinted with capColor or brand color)
        const skirtHex = skill.capColor || skill.color;
        const baseCol = new THREE.Color(skirtHex).lerp(new THREE.Color(skill.color), 0.22).multiplyScalar(0.88);
        const bodyMat = new THREE.MeshStandardMaterial({
            color: baseCol,
            roughness: 0.74,
            metalness: 0.05
        });
        const bodyMesh = new THREE.Mesh(sharedKeyGeom, bodyMat);

        // High-DPI anti-glare official icon top decal
        const legendTex = createKeycapLegendTexture(skill, maxAniso);
        const legendMat = new THREE.MeshBasicMaterial({
            map: legendTex,
            transparent: true,
            depthWrite: false,
            toneMapped: false
        });
        const legendMesh = new THREE.Mesh(legendGeom, legendMat);
        legendMesh.rotation.x = -Math.PI / 2;
        legendMesh.position.y = keyTopY + 0.005;

        keyGroup.add(bodyMesh);
        keyGroup.add(legendMesh);
        keyboardModel.add(keyGroup);

        bodyMesh.userData.keyIndex = idx;
        legendMesh.userData.keyIndex = idx;
        pickableMeshes.push(bodyMesh, legendMesh);

        keycapObjects.push({
            index: idx,
            skill,
            group: keyGroup,
            bodyMat,
            stemMat,
            baseX: x,
            baseZ: z,
            currentY: 0,
            targetY: 0,
            pressImpulse: 0
        });
    });

    // ==================== 7. SKILL READOUT UI (WITH OFFICIAL SVG BADGE) & QUICK KEY BAR ====================
    const skillKeyBadge = document.getElementById('skill-key-badge');
    const skillCategory = document.getElementById('skill-category');
    const skillIconBox = document.getElementById('skill-icon-box');
    const skillTitle = document.getElementById('skill-title');
    const skillQuote = document.getElementById('skill-quote');
    const skillChips = document.getElementById('skill-chips');
    const skillReadout = document.getElementById('skill-readout');
    const quickKeyBar = document.getElementById('quick-key-bar');

    const floatingHud = document.getElementById('floating-key-hud');
    const hudKey = document.getElementById('hud-key');
    const hudTitle = document.getElementById('hud-title');
    const hudQuote = document.getElementById('hud-quote');
    let hudTimer = null;

    let selectedKeyIndex = 0;

    // Populate accessible quick-select buttons
    const quickButtons = SKILLS.map((sk, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quick-key-btn' + (idx === 0 ? ' active' : '');
        btn.textContent = sk.label;
        const loc = getSkillLocale(sk);
        btn.title = `${loc.title} [${I18N[currentLang].keyWord} ${sk.key}]`;
        btn.addEventListener('click', () => {
            triggerKeyPress(idx, true);
        });
        quickKeyBar.appendChild(btn);
        return btn;
    });

    function showFloatingHudIfOutsideSkills(sk) {
        if (!floatingHud || !skillReadout) return;
        const rect = skillReadout.getBoundingClientRect();
        const skillsVisible = rect.top < window.innerHeight * 0.78 && rect.bottom > window.innerHeight * 0.22;
        if (skillsVisible) {
            floatingHud.hidden = true;
            return;
        }
        const loc = getSkillLocale(sk);
        hudKey.textContent = `[${sk.key}]`;
        hudTitle.textContent = loc.title;
        hudQuote.textContent = loc.quote;
        floatingHud.hidden = false;
        clearTimeout(hudTimer);
        hudTimer = setTimeout(() => {
            floatingHud.hidden = true;
        }, 2800);
    }

    function selectSkill(idx, userInitiated = false) {
        if (idx < 0 || idx >= SKILLS.length) return;
        selectedKeyIndex = idx;
        const sk = SKILLS[idx];
        const loc = getSkillLocale(sk);
        const kc = keycapObjects[idx];

        document.documentElement.style.setProperty('--accent-active', sk.color);
        skillKeyBadge.textContent = `${I18N[currentLang].keyWord} [${sk.key}]`;
        skillCategory.textContent = loc.category;
        skillTitle.textContent = loc.title;
        skillQuote.textContent = loc.quote;

        if (skillIconBox && Object.prototype.hasOwnProperty.call(SVG_ICONS, sk.icon)) {
            const svgDoc = new DOMParser().parseFromString(SVG_ICONS[sk.icon], 'image/svg+xml');
            const svgEl = svgDoc.documentElement;
            if (svgEl && svgEl.tagName.toLowerCase() === 'svg' && !svgEl.querySelector('script')) {
                skillIconBox.replaceChildren(document.importNode(svgEl, true));
            }
            skillIconBox.style.borderColor = `${sk.color}66`;
            skillIconBox.style.background = `radial-gradient(circle at 30% 25%, ${sk.color}28, rgba(15, 23, 42, 0.85))`;
        }

        skillChips.textContent = '';
        loc.chips.forEach(ch => {
            const span = document.createElement('span');
            span.textContent = ch;
            skillChips.appendChild(span);
        });

        skillReadout.style.borderColor = `${sk.color}55`;
        activeKeyLight.color.set(sk.color);
        activeKeyLight.position.set(kc.baseX, -0.22, kc.baseZ);

        quickButtons.forEach((b, i) => b.classList.toggle('active', i === idx));

        const activeBtn = quickButtons[idx];
        if (activeBtn && quickKeyBar && quickKeyBar.scrollWidth > quickKeyBar.clientWidth) {
            const targetLeft = activeBtn.offsetLeft - (quickKeyBar.clientWidth * 0.5) + (activeBtn.offsetWidth * 0.5);
            quickKeyBar.scrollTo({
                left: Math.max(0, targetLeft),
                behavior: userInitiated ? 'smooth' : 'auto'
            });
        }

        if (userInitiated) {
            showFloatingHudIfOutsideSkills(sk);
        }
    }

    function triggerKeyPress(idx, withSound = true) {
        selectSkill(idx, true);
        const kc = keycapObjects[idx];
        kc.pressImpulse = -0.26;
        if (withSound) playKeySound(1.0);
    }

    // Initialize with AWS selected
    selectSkill(0, false);

    // ==================== 8. MOBILE NAVIGATION MENU & RAYCASTING (MOUSE + TOUCH + KEYBOARD) ====================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

    function closeMobileMenu() {
        if (!mobileNavDrawer || mobileNavDrawer.hidden) return;
        mobileNavDrawer.hidden = true;
        if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
        if (mobileMenuIcon) mobileMenuIcon.textContent = '☰';
    }

    if (mobileMenuBtn && mobileNavDrawer) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const willOpen = mobileNavDrawer.hidden;
            mobileNavDrawer.hidden = !willOpen;
            mobileMenuBtn.setAttribute('aria-expanded', String(willOpen));
            if (mobileMenuIcon) mobileMenuIcon.textContent = willOpen ? '✕' : '☰';
        });

        mobileNavDrawer.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => closeMobileMenu());
        });

        window.addEventListener('pointerdown', (e) => {
            if (!mobileNavDrawer.hidden && e.target instanceof Element && !e.target.closest('.navbar')) {
                closeMobileMenu();
            }
        });
    }

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    const mouseSmooth = { x: 0, y: 0, tx: 0, ty: 0 };
    let hoveredKeyIndex = -1;

    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let ringX = cursorX;
    let ringY = cursorY;

    function isOverInteractiveDOM(target) {
        if (!target || !(target instanceof Element)) return false;
        return Boolean(target.closest('a, button, input, textarea, .project-card, .modal-card, .navbar, .mobile-nav-drawer, .skill-readout, .about-card, .timeline-card, .social-cta-btn'));
    }

    window.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch') {
            pointerNDC.set(-99, -99);
            return;
        }

        cursorX = e.clientX;
        cursorY = e.clientY;
        if (cursorDot) {
            cursorDot.style.left = `${cursorX}px`;
            cursorDot.style.top = `${cursorY}px`;
        }

        mouseSmooth.tx = (e.clientX / window.innerWidth) * 2 - 1;
        mouseSmooth.ty = -(e.clientY / window.innerHeight) * 2 + 1;

        if (isOverInteractiveDOM(e.target)) {
            pointerNDC.set(-99, -99);
            if (cursorRing) cursorRing.classList.toggle('active', Boolean(e.target.closest('a, button, .project-card')));
            document.body.style.cursor = '';
            return;
        }

        pointerNDC.set(mouseSmooth.tx, mouseSmooth.ty);
    }, { passive: true });

    const touchTapState = { x: 0, y: 0, time: 0, overUI: false, active: false };

    function raycastKeyAtClientPos(clientX, clientY) {
        const nx = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
        const ny = -(clientY / Math.max(1, window.innerHeight)) * 2 + 1;
        raycaster.setFromCamera({ x: nx, y: ny }, camera);
        const hits = raycaster.intersectObjects(pickableMeshes, false);
        return hits.length > 0 ? hits[0].object.userData.keyIndex : -1;
    }

    window.addEventListener('pointerdown', (e) => {
        ensureAudio();
        if (e.pointerType === 'touch') {
            touchTapState.x = e.clientX;
            touchTapState.y = e.clientY;
            touchTapState.time = performance.now();
            touchTapState.overUI = isOverInteractiveDOM(e.target);
            touchTapState.active = true;
            return;
        }

        if (isOverInteractiveDOM(e.target)) return;
        const idx = raycastKeyAtClientPos(e.clientX, e.clientY);
        if (idx !== -1) {
            triggerKeyPress(idx, true);
        }
    });

    window.addEventListener('pointerup', (e) => {
        if (e.pointerType !== 'touch' || !touchTapState.active) return;
        touchTapState.active = false;
        if (touchTapState.overUI) return;

        const moved = Math.hypot(e.clientX - touchTapState.x, e.clientY - touchTapState.y);
        const elapsed = performance.now() - touchTapState.time;
        // Only trigger 3D key press on a clean tap, never during a scroll swipe
        if (moved < 14 && elapsed < 500) {
            const idx = raycastKeyAtClientPos(e.clientX, e.clientY);
            if (idx !== -1) {
                triggerKeyPress(idx, true);
            }
        }
    });

    // Physical Keyboard Press Support ("hint: press a key")
    const codeMap = new Map(SKILLS.map((s, i) => [s.code, i]));
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileMenu();
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        ensureAudio();
        const idx = codeMap.get(e.code);
        if (idx !== undefined) {
            triggerKeyPress(idx, true);
        }
    });

    // ==================== 9. RESPONSIVE VIEWPORT & DOM-SLOT SCROLL CHOREOGRAPHY ====================
    const stageTarget = {
        x: 2.4,
        y: 0.05,
        z: 0.2,
        rotX: 1.02,
        rotY: -0.15,
        rotZ: 0.0,
        scale: 0.86
    };

    const sectionElements = ['hero', 'skills', 'about', 'projects', 'redes']
        .map(id => document.getElementById(id));

    const heroSpacer = document.getElementById('hero-spacer');
    const skillsSpacer = document.getElementById('skills-spacer');
    const contactSpacer = document.getElementById('contact-spacer');

    function smoothstep01(v) {
        const c = Math.max(0, Math.min(1, v));
        return c * c * (3 - 2 * c);
    }

    function lerpPose(a, b, t) {
        return {
            x: a.x + (b.x - a.x) * t,
            y: a.y + (b.y - a.y) * t,
            z: a.z + (b.z - a.z) * t,
            rotX: a.rotX + (b.rotX - a.rotX) * t,
            rotY: a.rotY + (b.rotY - a.rotY) * t,
            rotZ: a.rotZ + (b.rotZ - a.rotZ) * t,
            scale: a.scale + (b.scale - a.scale) * t
        };
    }

    // Projects any DOM slot bounding box into exact 3D PerspectiveCamera world coordinates & fit scale
    function rectToWorldPose(el, zDepth, rotX, rotY, padFactor = 0.94) {
        const vw = Math.max(1, window.innerWidth);
        const vh = Math.max(1, window.innerHeight);
        const dist = camera.position.z - zDepth;
        const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
        const visW = visH * (vw / vh);

        if (!el) {
            return { x: 0, y: 0, z: zDepth, rotX, rotY, rotZ: 0, scale: Math.min(0.88, (visW * 0.42) / 6.45) };
        }

        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const nx = (cx / vw) - 0.5;
        const ny = 0.5 - (cy / vh);

        const slotWorldW = (Math.max(180, rect.width) / vw) * visW;
        const slotWorldH = (Math.max(160, rect.height) / vh) * visH;

        // Keyboard chassis is 6.45w x 5.27d (~4.35 projected height when tilted at rotX ~1.05)
        const fitW = (slotWorldW * padFactor) / 6.45;
        const fitH = (slotWorldH * padFactor) / 4.35;
        const scale = Math.max(0.30, Math.min(0.98, Math.min(fitW, fitH)));

        return {
            x: nx * visW,
            y: ny * visH,
            z: zDepth,
            rotX,
            rotY,
            rotZ: 0.0,
            scale
        };
    }

    function computeDesktopPresets() {
        const heroSlot = rectToWorldPose(heroSpacer, 0.20, 1.00, -0.16, 0.94);
        const skillsSlot = rectToWorldPose(skillsSpacer, 0.65, 1.08, -0.10, 0.96);
        const contactSlot = rectToWorldPose(contactSpacer, 0.35, 1.02, -0.16, 0.94);

        return [
            // 0: Hero (exact right column X & fit scale on any notebook, PC or ultrawide)
            { x: heroSlot.x,     y: 0.04,  z: 0.20, rotX: 1.00, rotY: -0.16, rotZ: 0.00, scale: heroSlot.scale },
            // 1: Skills (closer, straight-on ergonomic view inside right column)
            { x: skillsSlot.x,   y: -0.12, z: 0.65, rotX: 1.08, rotY: -0.10, rotZ: 0.00, scale: skillsSlot.scale },
            // 2: About (symmetric left behind frosted glass cards)
            { x: -heroSlot.x,    y: 0.10,  z: -2.4, rotX: 0.92, rotY:  0.24, rotZ: 0.00, scale: heroSlot.scale * 0.92 },
            // 3: Projects (level horizon behind project cards)
            { x: 0.0,            y: 1.95,  z: -3.1, rotX: 1.02, rotY:  0.00, rotZ: 0.00, scale: heroSlot.scale * 0.92 },
            // 4: Contact (clean balanced angle beside form)
            { x: contactSlot.x,  y: -0.16, z: 0.35, rotX: 1.02, rotY: -0.16, rotZ: 0.00, scale: contactSlot.scale }
        ];
    }

    function computeMobileScrollPose() {
        const vh = Math.max(1, window.innerHeight);
        const heroPose = rectToWorldPose(heroSpacer, 0.0, 1.05, -0.05, 0.96);
        const skillsPose = rectToWorldPose(skillsSpacer, 0.0, 1.08, 0.00, 0.97);
        const contactPose = rectToWorldPose(contactSpacer, 0.0, 1.05, -0.06, 0.96);
        const bgPose = {
            x: 0.0,
            y: 0.12,
            z: -5.2,
            rotX: 0.98,
            rotY: 0.14,
            rotZ: 0.0,
            scale: skillsPose.scale * 0.85
        };

        const sRect = skillsSpacer ? skillsSpacer.getBoundingClientRect() : null;
        const cRect = contactSpacer ? contactSpacer.getBoundingClientRect() : null;

        // 1) Transition into Contact slot when scrolling near bottom
        if (cRect && cRect.top < vh * 0.95) {
            const tContact = smoothstep01((vh * 0.95 - cRect.top) / (vh * 0.34));
            return lerpPose(bgPose, contactPose, tContact);
        }

        if (sRect) {
            // 2) Above / transitioning from Hero slot into Skills slot
            if (sRect.top > vh * 0.52) {
                const tToSkills = smoothstep01((vh * 0.92 - sRect.top) / (vh * 0.40));
                return lerpPose(heroPose, skillsPose, tToSkills);
            }

            // 3) Locked inside Skills slot while reading & tapping keys
            if (sRect.bottom > vh * 0.12) {
                return skillsPose;
            }

            // 4) Skills slot scrolling off top -> recede into deep-space background for About & Projects
            const tToBg = smoothstep01((vh * 0.12 - sRect.bottom) / (vh * 0.35));
            return lerpPose(skillsPose, bgPose, tToBg);
        }

        return heroPose;
    }

    function updateStageFromScroll(snap = false) {
        const isMobileLayout = window.innerWidth <= 980;
        let out;

        if (isMobileLayout) {
            out = computeMobileScrollPose();
        } else {
            const presets = computeDesktopPresets();
            const vc = window.scrollY + window.innerHeight * 0.5;
            const centers = sectionElements.map(el => {
                if (!el) return 0;
                const r = el.getBoundingClientRect();
                return r.top + window.scrollY + r.height * 0.5;
            });

            out = presets[0];
            if (vc <= centers[0]) {
                out = presets[0];
            } else if (vc >= centers[centers.length - 1]) {
                out = presets[presets.length - 1];
            } else {
                for (let i = 0; i < centers.length - 1; i++) {
                    if (vc >= centers[i] && vc <= centers[i + 1]) {
                        const span = Math.max(1, centers[i + 1] - centers[i]);
                        const t = smoothstep01((vc - centers[i]) / span);
                        out = lerpPose(presets[i], presets[i + 1], t);
                        break;
                    }
                }
            }
        }

        Object.assign(stageTarget, out);
        if (snap) {
            keyboardRig.position.set(out.x, out.y, out.z);
            keyboardRig.rotation.set(out.rotX, out.rotY, out.rotZ);
            keyboardRig.scale.setScalar(out.scale);
        }
    }

    updateStageFromScroll(true);

    let lastWinW = window.innerWidth;
    let lastWinH = window.innerHeight;

    function handleViewportResize(force = false) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const widthChanged = w !== lastWinW;
        const heightDelta = Math.abs(h - lastWinH);

        // Ignore tiny mobile browser URL-bar height shifts (<110px) to prevent scroll stutter
        if (!force && !widthChanged && w <= 980 && heightDelta < 110) {
            updateStageFromScroll(false);
            return;
        }

        lastWinW = w;
        lastWinH = h;
        if (w > 980) closeMobileMenu();

        resizeStars();
        camera.aspect = w / Math.max(1, h);
        camera.updateProjectionMatrix();
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(w, h);
        updateStageFromScroll(false);
    }

    window.addEventListener('resize', () => handleViewportResize(false));
    window.addEventListener('orientationchange', () => {
        setTimeout(() => handleViewportResize(true), 120);
    });

    // ==================== 10. MODAL & LANGUAGE TOGGLE (PT / EN) INTERACTIONS ====================
    const modalBackdrop = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalBadge = document.getElementById('modal-badge');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalBullets = document.getElementById('modal-bullets');
    const modalTags = document.getElementById('modal-tags');
    const modalRepoBtn = document.getElementById('modal-repo-btn');
    let activeModalProjectKey = null;

    function openProjectModal(key) {
        if (!Object.prototype.hasOwnProperty.call(PROJECT_DETAILS, key)) return;
        const data = PROJECT_DETAILS[key];
        if (!data || !modalBackdrop) return;
        activeModalProjectKey = key;
        const loc = getProjectLocale(data);

        modalBadge.textContent = loc.badge;
        modalTitle.textContent = loc.title;
        modalDesc.textContent = loc.desc;

        modalBullets.textContent = '';
        loc.bullets.forEach(b => {
            const li = document.createElement('li');
            li.textContent = b;
            modalBullets.appendChild(li);
        });

        modalTags.textContent = '';
        data.tags.forEach(t => {
            const span = document.createElement('span');
            span.textContent = t;
            modalTags.appendChild(span);
        });

        try {
            const safeUrl = new URL(data.url);
            if (safeUrl.protocol === 'https:') {
                modalRepoBtn.href = safeUrl.href;
            }
        } catch (_) {}

        modalBackdrop.hidden = false;
    }

    document.querySelectorAll('.project-modal-btn').forEach(btn => {
        btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
    });

    document.querySelectorAll('.project-visual').forEach(vis => {
        vis.style.cursor = 'pointer';
        vis.addEventListener('click', () => {
            const card = vis.closest('.project-card');
            if (card) openProjectModal(card.dataset.project);
        });
    });

    if (modalClose && modalBackdrop) {
        modalClose.addEventListener('click', () => { modalBackdrop.hidden = true; });
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) modalBackdrop.hidden = true;
        });
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !modalBackdrop.hidden) modalBackdrop.hidden = true;
        });
    }

    const langToggleBtn = document.getElementById('lang-toggle');
    const langPtEl = document.getElementById('lang-pt');
    const langEnEl = document.getElementById('lang-en');
    const metaDescEl = document.querySelector('meta[name="description"]');

    function applyLanguage(lang) {
        currentLang = (lang === 'en') ? 'en' : 'pt';
        try {
            window.localStorage.setItem('cgs_lang', currentLang);
        } catch (_) {}

        const dict = I18N[currentLang];
        document.documentElement.lang = (currentLang === 'en') ? 'en' : 'pt-BR';
        document.title = dict.metaTitle;
        if (metaDescEl) metaDescEl.setAttribute('content', dict.metaDesc);

        if (langPtEl) langPtEl.classList.toggle('active', currentLang === 'pt');
        if (langEnEl) langEnEl.classList.toggle('active', currentLang === 'en');
        if (langToggleBtn) {
            langToggleBtn.title = dict.langSwitchAria;
            langToggleBtn.setAttribute('aria-label', dict.langSwitchAria);
        }

        syncSoundButtonLabels();

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.getAttribute('data-i18n');
            if (k && Object.prototype.hasOwnProperty.call(dict.text, k)) {
                el.textContent = dict.text[k];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            const k = el.getAttribute('data-i18n-aria');
            if (k && Object.prototype.hasOwnProperty.call(dict.aria, k)) {
                el.setAttribute('aria-label', dict.aria[k]);
            }
        });

        document.querySelectorAll('[data-i18n-rich]').forEach(el => {
            const k = el.getAttribute('data-i18n-rich');
            if (k && Object.prototype.hasOwnProperty.call(dict.rich, k)) {
                renderRichSegments(el, dict.rich[k]);
            }
        });

        quickButtons.forEach((btn, idx) => {
            const sk = SKILLS[idx];
            const loc = getSkillLocale(sk);
            btn.title = `${loc.title} [${dict.keyWord} ${sk.key}]`;
        });

        selectSkill(selectedKeyIndex, false);

        if (floatingHud && !floatingHud.hidden && SKILLS[selectedKeyIndex]) {
            const loc = getSkillLocale(SKILLS[selectedKeyIndex]);
            hudTitle.textContent = loc.title;
            hudQuote.textContent = loc.quote;
        }

        if (modalBackdrop && !modalBackdrop.hidden && activeModalProjectKey) {
            openProjectModal(activeModalProjectKey);
        }
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            ensureAudio();
            playKeySound(0.75);
            applyLanguage(currentLang === 'pt' ? 'en' : 'pt');
        });
    }

    applyLanguage(currentLang);

    // ==================== 11. MAIN 60FPS ANIMATION LOOP ====================
    function animate(time) {
        requestAnimationFrame(animate);

        renderStars(time);
        updateStageFromScroll(false);

        if (cursorRing) {
            ringX += (cursorX - ringX) * 0.18;
            ringY += (cursorY - ringY) * 0.18;
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
        }

        mouseSmooth.x += (mouseSmooth.tx - mouseSmooth.x) * 0.06;
        mouseSmooth.y += (mouseSmooth.ty - mouseSmooth.y) * 0.06;

        const isMob = window.innerWidth <= 980;
        const floatY = Math.sin(time * 0.0016) * (isMob ? 0.04 : 0.07);
        const floatRotZ = Math.cos(time * 0.0012) * 0.008;
        const posLerp = isMob ? 0.28 : 0.08;

        keyboardRig.position.x += (stageTarget.x - keyboardRig.position.x) * posLerp;
        keyboardRig.position.y += ((stageTarget.y + floatY) - keyboardRig.position.y) * posLerp;
        keyboardRig.position.z += (stageTarget.z - keyboardRig.position.z) * 0.12;

        const targetRX = stageTarget.rotX - (isMob ? 0 : mouseSmooth.y * 0.045);
        const targetRY = stageTarget.rotY + (isMob ? 0 : mouseSmooth.x * 0.055);
        const targetRZ = stageTarget.rotZ + floatRotZ;

        keyboardRig.rotation.x += (targetRX - keyboardRig.rotation.x) * 0.10;
        keyboardRig.rotation.y += (targetRY - keyboardRig.rotation.y) * 0.10;
        keyboardRig.rotation.z += (targetRZ - keyboardRig.rotation.z) * 0.10;

        const nextScale = keyboardRig.scale.x + (stageTarget.scale - keyboardRig.scale.x) * 0.12;
        keyboardRig.scale.setScalar(nextScale);

        if (pointerNDC.x > -10) {
            raycaster.setFromCamera(pointerNDC, camera);
            const hits = raycaster.intersectObjects(pickableMeshes, false);
            if (hits.length > 0) {
                const hitIdx = hits[0].object.userData.keyIndex;
                if (hoveredKeyIndex !== hitIdx) {
                    hoveredKeyIndex = hitIdx;
                    selectSkill(hitIdx, true);
                    playKeySound(0.42);
                }
                document.body.style.cursor = 'pointer';
                if (cursorRing) cursorRing.classList.add('active');
            } else {
                if (hoveredKeyIndex !== -1) {
                    hoveredKeyIndex = -1;
                    document.body.style.cursor = '';
                    if (cursorRing) cursorRing.classList.remove('active');
                }
            }
        } else if (hoveredKeyIndex !== -1) {
            hoveredKeyIndex = -1;
        }

        for (let i = 0; i < keycapObjects.length; i++) {
            const kc = keycapObjects[i];
            const isHovered = (i === hoveredKeyIndex);
            const isSelected = (i === selectedKeyIndex);

            kc.pressImpulse *= 0.80;
            const restOffset = isHovered ? -0.09 : (isSelected ? -0.035 : 0);
            kc.targetY = restOffset + kc.pressImpulse;
            kc.currentY += (kc.targetY - kc.currentY) * 0.28;
            kc.group.position.y = kc.currentY;

            const targetGlow = isHovered ? 0.95 : (isSelected ? 0.65 : 0.18);
            kc.stemMat.opacity += (targetGlow - kc.stemMat.opacity) * 0.18;
        }

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
})();
