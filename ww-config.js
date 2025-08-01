export default {
  editor: {
    label: {
      en: "Tooltip Component",
    },
    icon: "info",
  },
  properties: {
    buttonText: {
      label: {
        en: "Button Text",
      },
      type: "Text",
      defaultValue: "Hover me",
      section: "Content",
    },
    tooltipText: {
      label: {
        en: "Tooltip Text",
      },
      type: "Text",
      defaultValue: "This is a tooltip",
      section: "Content",
    },
    position: {
      label: {
        en: "Position",
      },
      type: "Select",
      defaultValue: "top",
      section: "Style",
      options: {
        options: [
          { label: "Top", value: "top" },
          { label: "Bottom", value: "bottom" },
          { label: "Left", value: "left" },
          { label: "Right", value: "right" },
        ],
      },
    },
    tooltipColor: {
      label: {
        en: "Tooltip Text Color",
      },
      type: "Color",
      defaultValue: "#1f2937",
      section: "Style",
    },
    tooltipBg: {
      label: {
        en: "Tooltip Background",
      },
      type: "Color",
      defaultValue: "#ffffff",
      section: "Style",
    },
  },
};
