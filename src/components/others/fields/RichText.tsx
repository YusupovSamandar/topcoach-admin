import { useEffect, useRef } from "react";
import { getEditor } from "../../../configs/rich-text.editor";

interface Props {
  data: any;
}
export const RichTextField = ({ data }: Props) => {
  const ejInstance = useRef<any>();

  useEffect(() => {
    console.log("data", data);
    if (!ejInstance.current && !!data) {
      const editor = getEditor(
        "editorjs",
        { ...data, version: "2.31.0" },
        false,
        () => {
          ejInstance.current = editor;
        },
      );
    }

    return () => {
      ejInstance?.current?.destroy();
      ejInstance.current = null;
    };
  }, [data]);
  console.log("ejInstance", ejInstance);

  return <div id="editorjs"></div>;
};
