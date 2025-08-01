<template>
  <div class="ww-tooltip-section">
    <div class="tooltip-demo">
      <h3>WeWeb Tooltip Component</h3>
      <p>Composant tooltip moderne et accessible</p>
      
      <div class="demo-buttons">
        <button 
          class="demo-button"
          @mouseenter="showTooltip"
          @mouseleave="hideTooltip"
          @focus="showTooltip"
          @blur="hideTooltip"
        >
          {{ content.buttonText || 'Hover me' }}
        </button>
      </div>

      <transition name="tooltip">
        <div 
          v-if="isVisible"
          class="tooltip"
          :class="`tooltip--${content.position || 'top'}`"
          :style="tooltipStyle"
        >
          {{ content.tooltipText || 'This is a tooltip' }}
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    content: { type: Object, required: true },
  },
  data() {
    return {
      isVisible: false
    };
  },
  computed: {
    tooltipStyle() {
      return {
        '--tooltip-color': this.content.tooltipColor || '#1f2937',
        '--tooltip-bg': this.content.tooltipBg || '#ffffff'
      };
    },
  },
  methods: {
    showTooltip() {
      this.isVisible = true;
    },
    hideTooltip() {
      this.isVisible = false;
    }
  }
};
</script>

<style lang="scss" scoped>
.ww-tooltip-section {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 300px;
  padding: 20px;
}

.tooltip-demo {
  text-align: center;
  
  h3 {
    font-size: 24px;
    margin-bottom: 8px;
    color: #333;
  }
  
  p {
    margin-bottom: 24px;
    color: #666;
  }
}

.demo-buttons {
  margin-bottom: 20px;
}

.demo-button {
  padding: 12px 24px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
  position: relative;
  
  &:hover {
    background: #2563eb;
  }
}

.tooltip {
  position: absolute;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.4;
  max-width: 200px;
  text-align: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  pointer-events: none;
  
  &--top {
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 8px;
  }
  
  &--bottom {
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-top: 8px;
  }
  
  &--left {
    right: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-right: 8px;
  }
  
  &--right {
    left: 100%;
    top: 50%;
    transform: translateY(-50%);
    margin-left: 8px;
  }
}

.tooltip-enter-active,
.tooltip-leave-active {
  transition: all 0.2s ease;
}

.tooltip-enter,
.tooltip-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

.tooltip-enter-to,
.tooltip-leave {
  opacity: 1;
  transform: scale(1);
}
</style>
