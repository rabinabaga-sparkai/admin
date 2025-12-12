import get from 'lodash/get';
import { useFormikContext } from 'formik';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { Box, Paper, Typography } from '@mui/material';
import { toFormattedTitle } from 'utils/convertToScreamingSnakeCase';

// Utility: Clean up extra <p><br></p> blocks Quill injects
const cleanQuillHtml = (html: string): string => {
  let cleaned = html;

  // Collapse multiple consecutive <p><br></p>
  cleaned = cleaned.replace(/(<p><br><\/p>\s*){2,}/g, '<p><br></p>');

  // Remove <p><br></p> before block elements
  cleaned = cleaned.replace(
    /<p><br><\/p>(\s*)(<(h[1-6]|ul|ol|blockquote|pre|table)[^>]*>)/g,
    '$2'
  );

  // Remove <p><br></p> after block elements
  cleaned = cleaned.replace(
    /(<\/(h[1-6]|ul|ol|blockquote|pre|table)>)(\s*)<p><br><\/p>/g,
    '$1'
  );

  return cleaned;
};

const RichTextElement = <T extends string>({ formField }: { formField: T }) => {
  const { values, setFieldValue, touched, errors, handleBlur } =
    useFormikContext<any>();
  const value = get(values, formField) || '';

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      [{ font: [] }],
      [{ size: ['small', false, 'large', 'huge'] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ color: [] }, { background: [] }],
      [{ script: 'sub' }, { script: 'super' }],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ indent: '-1' }, { indent: '+1' }],
      [{ direction: 'rtl' }],
      [{ align: [] }],
      ['link', 'image', 'video'],
      ['clean'],
    ],
    clipboard: {
      matchVisual: false,
    },
  };

  const formats = [
    'header',
    'font',
    'size',
    'bold',
    'italic',
    'underline',
    'strike',
    'color',
    'background',
    'script',
    'list',
    'bullet',
    'indent',
    'direction',
    'align',
    'link',
    'image',
    'video',
  ];

  const handleChange = (rawContent: string) => {
    const cleanedContent = cleanQuillHtml(rawContent);
    if (cleanedContent !== value) {
      setFieldValue(formField, cleanedContent);
    }
  };

  return (
    <Box>
      <Paper sx={{ p: 3, mb: 2 }} style={{ height: 250 }}>
        <Typography variant="body1" sx={{ mb: 1 }}>
          {toFormattedTitle(formField)}
        </Typography>
        <ReactQuill
          theme="snow"
          value={value}
          onChange={handleChange}
          onBlur={() => handleBlur({ target: { name: formField } })}
          style={{ height: 150 }}
          modules={modules}
          formats={formats}
        />
        {touched[formField] && errors[formField] && (
          <Typography color="error" variant="body2">
            {
              (errors[formField]
                ? typeof errors[formField] === 'string'
                  ? errors[formField]
                  : Array.isArray(errors[formField])
                    ? (errors[formField] as string[]).join(', ')
                    : JSON.stringify(errors[formField])
                : '') as string
            }
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default RichTextElement;
