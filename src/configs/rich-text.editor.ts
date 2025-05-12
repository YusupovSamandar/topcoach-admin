// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import EditorJS from "@editorjs/editorjs";
import SimpleImage from "@editorjs/simple-image";
import Header from "@editorjs/header";
import RawTool from "@editorjs/raw";
import Embed from "@editorjs/embed";
import Quote from "@editorjs/quote";

export const getEditor = (
  id: string,
  data?: any,
  readOnly = true,
  onReady?: () => void,
  onChange?: (
    api: API,
    event:
      | BlockMutationEventMap[keyof BlockMutationEventMap]
      | CustomEvent<any>,
  ) => void,
) => {
  return new EditorJS({
    holder: id,
    readOnly,
    inlineToolbar: true,
    tools: {
      header: Header,
      raw: RawTool,
      image: {
        class: SimpleImage,
        inlineToolbar: true,
        config: {
          placeholder: "paste image url",
        },
      },
      embed: Embed,
      quote: Quote,
    },
    data,
    onReady,
    onChange,
  });
};

// export const editor = new EditorJS({
//   holder: 'editorjs',
//   tools: {
//     header: Header,
//     raw: RawTool,
//     image: SimpleImage,
//     embed: Embed,
//     quote: Quote,
//   },
// });
