<template>
  <div class="qr-scanner-wrapper" :style="rootStyles">
    <div class="qr-scanner-card" :style="cardStyles">
      <!-- Top Icon -->
      <div v-if="content?.showIconTop" class="icon-container">
        <div class="icon-circle" :style="iconCircleStyles">
          <svg
            v-if="!internalIsVerified"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            :style="{ color: content?.primaryColor || '#5b5ff9' }"
          >
            <rect x="3" y="3" width="7" height="7" :stroke="content?.primaryColor || '#5b5ff9'" stroke-width="2" fill="none" />
            <rect x="14" y="3" width="7" height="7" :stroke="content?.primaryColor || '#5b5ff9'" stroke-width="2" fill="none" />
            <rect x="3" y="14" width="7" height="7" :stroke="content?.primaryColor || '#5b5ff9'" stroke-width="2" fill="none" />
            <path d="M16 16L18 16M18 16L18 18M18 16L20 16M18 16L18 14" :stroke="content?.primaryColor || '#5b5ff9'" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <svg
            v-else
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            :style="{ color: content?.successColor || '#10b981' }"
          >
            <circle cx="12" cy="12" r="10" :stroke="content?.successColor || '#10b981'" stroke-width="2" fill="none" />
            <path d="M8 12L11 15L16 9" :stroke="content?.successColor || '#10b981'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>

      <!-- Title and Subtitle -->
      <div class="header-section">
        <h2 class="title" :style="titleStyles">
          {{ internalIsVerified ? content?.successMessage : content?.title }}
        </h2>
        <p v-if="!internalIsVerified" class="subtitle" :style="subtitleStyles">
          {{ content?.subtitle }}
        </p>
      </div>

      <!-- QR Code or Success Checkmark -->
      <div class="qr-section" :style="qrSectionStyles">
        <transition :name="transitionName" mode="out-in">
          <!-- QR Code State -->
          <div v-if="!internalIsVerified" key="qr-code" class="qr-code-container">
            <img
              :src="content?.qrCodeUrl"
              :alt="content?.title || 'QR Code'"
              class="qr-code-image"
              :style="qrCodeStyles"
            />
          </div>

          <!-- Success State -->
          <div v-else key="success" class="success-container">
            <div class="success-checkmark" :style="successCheckmarkStyles">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle
                  cx="40"
                  cy="40"
                  r="38"
                  :stroke="content?.successColor || '#10b981'"
                  stroke-width="4"
                  fill="none"
                  class="checkmark-circle"
                />
                <path
                  d="M20 40L35 55L60 25"
                  :stroke="content?.successColor || '#10b981'"
                  stroke-width="4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="checkmark-path"
                />
              </svg>
            </div>
          </div>
        </transition>
      </div>

      <!-- Manual Code Section -->
      <div v-if="content?.showManualCode && !internalIsVerified" class="manual-code-section">
        <div class="divider-container">
          <div class="divider-line"></div>
          <span class="divider-text" :style="dividerTextStyles">
            {{ content?.manualCodeLabel }}
          </span>
          <div class="divider-line"></div>
        </div>

        <div class="code-input-container">
          <input
            v-model="internalManualCode"
            type="text"
            :readonly="!content?.enableManualInput"
            :placeholder="content?.manualCode"
            class="code-input"
            :style="codeInputStyles"
            @input="handleCodeInput"
          />
          <button
            v-if="content?.showCopyButton"
            @click="copyCode"
            class="copy-button"
            :style="copyButtonStyles"
            :title="copiedMessage ? 'Copied!' : 'Copy code'"
          >
            <svg
              v-if="!copiedMessage"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <svg
              v-else
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <!-- Action Button -->
      <div v-if="content?.showVerifyButton" class="button-section">
        <button
          @click="handleButtonClick"
          class="action-button"
          :style="actionButtonStyles"
        >
          <span>{{ internalIsVerified ? content?.continueButtonText : content?.verifyButtonText }}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      <!-- Custom Dropzone Content -->
      <div v-if="content?.customContentDropzone?.length" class="custom-content">
        <wwLayout path="customContentDropzone" direction="column" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    uid: { type: String, required: true },
    content: { type: Object, required: true },
    /* wwEditor:start */
    wwEditorState: { type: Object, required: true },
    /* wwEditor:end */
  },
  setup(props, { emit }) {
    const { ref, computed, watch, onMounted, onUnmounted } = window.Vue;

    // Internal Variables
    const {
      value: isVerified,
      setValue: setIsVerified,
    } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: "isVerified",
      type: "boolean",
      defaultValue: props.content?.isVerified || false,
    });

    const {
      value: manualCode,
      setValue: setManualCode,
    } = wwLib.wwVariable.useComponentVariable({
      uid: props.uid,
      name: "manualCode",
      type: "string",
      defaultValue: props.content?.manualCode || "",
    });

    // Local State
    const internalIsVerified = ref(props.content?.isVerified || false);
    const internalManualCode = ref(props.content?.manualCode || "");
    const copiedMessage = ref(false);
    const transitionName = ref("fade");
    const autoVerifyTimer = ref(null);

    // Computed Styles
    const rootStyles = computed(() => ({
      "--animation-duration": `${props.content?.animationDuration || 600}ms`,
    }));

    const cardStyles = computed(() => ({
      maxWidth: props.content?.cardWidth || "380px",
      padding: props.content?.cardPadding || "32px",
      backgroundColor: props.content?.cardBackground || "#ffffff",
      borderRadius: props.content?.cardBorderRadius || "16px",
      boxShadow: props.content?.cardShadow || "0 4px 24px rgba(0, 0, 0, 0.08)",
    }));

    const titleStyles = computed(() => ({
      color: internalIsVerified.value
        ? props.content?.successColor || "#10b981"
        : props.content?.textColor || "#1f2937",
    }));

    const subtitleStyles = computed(() => ({
      color: props.content?.subtitleColor || "#6b7280",
    }));

    const iconCircleStyles = computed(() => ({
      backgroundColor: internalIsVerified.value
        ? `${props.content?.successColor || "#10b981"}20`
        : props.content?.iconBackgroundColor || "#e8eaf6",
    }));

    const qrSectionStyles = computed(() => ({
      minHeight: props.content?.qrCodeSize || "200px",
    }));

    const qrCodeStyles = computed(() => ({
      width: props.content?.qrCodeSize || "200px",
      height: props.content?.qrCodeSize || "200px",
    }));

    const successCheckmarkStyles = computed(() => ({
      width: props.content?.qrCodeSize || "200px",
      height: props.content?.qrCodeSize || "200px",
    }));

    const dividerTextStyles = computed(() => ({
      color: props.content?.subtitleColor || "#6b7280",
    }));

    const codeInputStyles = computed(() => ({
      backgroundColor: props.content?.inputBackground || "#f9fafb",
      borderColor: props.content?.inputBorder || "#e5e7eb",
      color: props.content?.textColor || "#1f2937",
    }));

    const copyButtonStyles = computed(() => ({
      color: copiedMessage.value
        ? props.content?.successColor || "#10b981"
        : props.content?.subtitleColor || "#6b7280",
    }));

    const actionButtonStyles = computed(() => ({
      backgroundColor: props.content?.primaryColor || "#5b5ff9",
    }));

    // Methods
    const handleButtonClick = () => {
      if (internalIsVerified.value) {
        emit("trigger-event", {
          name: "continue-clicked",
          event: {},
        });
      } else {
        emit("trigger-event", {
          name: "verify-clicked",
          event: {
            manualCode: internalManualCode.value,
          },
        });

        // Auto-verify for demo purposes (remove in production)
        setTimeout(() => {
          verify();
        }, 500);
      }
    };

    const verify = () => {
      internalIsVerified.value = true;
      setIsVerified(true);

      emit("trigger-event", {
        name: "verified",
        event: {
          timestamp: new Date().toISOString(),
        },
      });
    };

    const copyCode = async () => {
      const code = internalManualCode.value || props.content?.manualCode || "";

      try {
        if (navigator?.clipboard?.writeText) {
          await navigator.clipboard.writeText(code);
        } else {
          // Fallback for older browsers
          const textArea = document.createElement("textarea");
          textArea.value = code;
          textArea.style.position = "fixed";
          textArea.style.left = "-999999px";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
        }

        copiedMessage.value = true;

        emit("trigger-event", {
          name: "code-copied",
          event: {
            code,
          },
        });

        setTimeout(() => {
          copiedMessage.value = false;
        }, 2000);
      } catch (err) {
        console.error("Failed to copy code:", err);
      }
    };

    const handleCodeInput = () => {
      setManualCode(internalManualCode.value);
      emit("trigger-event", {
        name: "manual-code-changed",
        event: {
          code: internalManualCode.value,
        },
      });
    };

    const setupAutoVerify = () => {
      if (autoVerifyTimer.value) {
        clearTimeout(autoVerifyTimer.value);
      }

      const delay = props.content?.autoVerifyDelay || 0;
      if (delay > 0 && !internalIsVerified.value) {
        autoVerifyTimer.value = setTimeout(() => {
          verify();
        }, delay * 1000);
      }
    };

    // Watchers
    watch(
      () => props.content?.isVerified,
      (newValue) => {
        if (newValue !== undefined) {
          internalIsVerified.value = newValue;
          setIsVerified(newValue);
        }
      }
    );

    watch(
      () => props.content?.manualCode,
      (newValue) => {
        if (newValue !== undefined && !props.content?.enableManualInput) {
          internalManualCode.value = newValue;
          setManualCode(newValue);
        }
      }
    );

    watch(
      () => props.content?.autoVerifyDelay,
      () => {
        setupAutoVerify();
      }
    );

    watch(
      () => [
        props.content?.title,
        props.content?.subtitle,
        props.content?.qrCodeUrl,
        props.content?.showManualCode,
        props.content?.showVerifyButton,
        props.content?.showIconTop,
      ],
      () => {
        // All reactivity handled by computed properties
      },
      { deep: true }
    );

    // Lifecycle
    onMounted(() => {
      setupAutoVerify();
    });

    onUnmounted(() => {
      if (autoVerifyTimer.value) {
        clearTimeout(autoVerifyTimer.value);
      }
    });

    return {
      internalIsVerified,
      internalManualCode,
      copiedMessage,
      transitionName,
      rootStyles,
      cardStyles,
      titleStyles,
      subtitleStyles,
      iconCircleStyles,
      qrSectionStyles,
      qrCodeStyles,
      successCheckmarkStyles,
      dividerTextStyles,
      codeInputStyles,
      copyButtonStyles,
      actionButtonStyles,
      handleButtonClick,
      copyCode,
      handleCodeInput,
    };
  },
};
</script>

<style lang="scss" scoped>
.qr-scanner-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

.qr-scanner-card {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

/* Icon Container */
.icon-container {
  .icon-circle {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all var(--animation-duration) ease;
  }
}

/* Header Section */
.header-section {
  text-align: center;

  .title {
    font-size: 24px;
    font-weight: 600;
    margin: 0 0 8px 0;
    transition: color var(--animation-duration) ease;
  }

  .subtitle {
    font-size: 14px;
    margin: 0;
    line-height: 1.5;
  }
}

/* QR Section */
.qr-section {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.qr-code-container {
  display: flex;
  align-items: center;
  justify-content: center;

  .qr-code-image {
    display: block;
    border-radius: 8px;
  }
}

.success-container {
  display: flex;
  align-items: center;
  justify-content: center;

  .success-checkmark {
    display: flex;
    align-items: center;
    justify-content: center;

    .checkmark-circle {
      stroke-dasharray: 240;
      stroke-dashoffset: 240;
      animation: drawCircle var(--animation-duration) ease forwards;
    }

    .checkmark-path {
      stroke-dasharray: 60;
      stroke-dashoffset: 60;
      animation: drawCheck var(--animation-duration) ease forwards;
      animation-delay: calc(var(--animation-duration) * 0.5);
    }
  }
}

@keyframes drawCircle {
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes drawCheck {
  to {
    stroke-dashoffset: 0;
  }
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: all var(--animation-duration) ease;
}

.fade-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

.fade-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

/* Manual Code Section */
.manual-code-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.divider-container {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;

  .divider-line {
    flex: 1;
    height: 1px;
    background-color: #e5e7eb;
  }

  .divider-text {
    font-size: 13px;
    white-space: nowrap;
  }
}

.code-input-container {
  display: flex;
  gap: 8px;
  align-items: center;

  .code-input {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid;
    border-radius: 8px;
    font-size: 14px;
    font-family: monospace;
    letter-spacing: 1px;
    text-align: center;
    font-weight: 600;
    transition: all 0.2s ease;

    &:focus {
      outline: none;
      border-color: currentColor;
      box-shadow: 0 0 0 3px rgba(91, 95, 249, 0.1);
    }

    &:read-only {
      cursor: default;
    }
  }

  .copy-button {
    padding: 12px;
    background: none;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;

    &:hover {
      background-color: #f9fafb;
      border-color: currentColor;
    }

    &:active {
      transform: scale(0.95);
    }
  }
}

/* Button Section */
.button-section {
  width: 100%;

  .action-button {
    width: 100%;
    padding: 14px 24px;
    border: none;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    color: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: all 0.2s ease;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &:active {
      transform: translateY(0);
    }

    svg {
      width: 20px;
      height: 20px;
    }
  }
}

/* Custom Content */
.custom-content {
  width: 100%;
  margin-top: 8px;
}

/* Responsive */
@media (max-width: 480px) {
  .qr-scanner-wrapper {
    padding: 12px;
  }

  .qr-scanner-card {
    gap: 20px;
  }

  .header-section .title {
    font-size: 20px;
  }

  .header-section .subtitle {
    font-size: 13px;
  }

  .code-input-container .code-input {
    font-size: 12px;
  }
}
</style>