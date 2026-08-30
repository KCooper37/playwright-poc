# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests/php-mortgage-app/a11y.spec.ts >> Accessibility Scans >> Calculator page should not have any automatically detectable accessibility issues
- Location: tests/php-mortgage-app/a11y.spec.ts:5:9

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -    1
+ Received  + 4441

- Array []
+ Array [
+   Object {
+     "description": "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds",
+     "help": "Elements must meet minimum color contrast ratio thresholds",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.12/color-contrast?application=playwright",
+     "id": "color-contrast",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#319795",
+               "contrastRatio": 3.5,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "13.5pt (18px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.5 (foreground color: #ffffff, background color: #319795, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<p class=\"error-subheading\">",
+                 "target": Array [
+                   ".error-subheading",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.5 (foreground color: #ffffff, background color: #319795, font size: 13.5pt (18px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"error-subheading\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".error-subheading",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#4fd1c5",
+               "contrastRatio": 1.86,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#ffffff",
+               "fontSize": "13.5pt (18px)",
+               "fontWeight": "bold",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 1.86 (foreground color: #ffffff, background color: #4fd1c5, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<strong>Error</strong>",
+                 "target": Array [
+                   ".error-subheading > strong",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 1.86 (foreground color: #ffffff, background color: #4fd1c5, font size: 13.5pt (18px), font weight: bold). Expected contrast ratio of 4.5:1",
+         "html": "<strong>Error</strong>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".error-subheading > strong",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Driver.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>338                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Driver-&gt;createQueryException                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-0 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-0 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&amp;line=338\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Driver.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>320                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Driver-&gt;executeStatement                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-1 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-1 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&amp;line=320\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Connection.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>317                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Driver-&gt;run                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-2 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-2 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Connection.php&amp;line=317\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-3\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-3",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Core/Retry/CommandRetry.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-3 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-3\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-3",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>71                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-3 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-3\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-3",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-3 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-3\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-3",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-3 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-3\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-3",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-3 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-3\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-3",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Core/Retry/CommandRetry.php&amp;line=71\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-3 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-4\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-4",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Connection.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-4 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-4\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-4",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>317                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-4 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-4\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-4",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-4 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-4\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-4",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Core\\Retry\\CommandRetry-&gt;run                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-4 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-4\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-4",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-4 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-4\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-4",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Connection.php&amp;line=317\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-4 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-5\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-5",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Query.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-5 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-5\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-5",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>239                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-5 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-5\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-5",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-5 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-5\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-5",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Connection-&gt;run                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-5 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-5\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-5",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-5 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-5\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-5",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Query.php&amp;line=239\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-5 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-6\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-6",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/ORM/Table.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-6 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-6\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-6",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>2329                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-6 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-6\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-6",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-6 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-6\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-6",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Query-&gt;execute                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-6 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-6\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-6",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-6 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-6\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-6",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&amp;line=2329\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-6 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-7\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-7",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/ORM/Table.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-7 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-7\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-7",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>2222                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-7 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-7\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-7",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-7 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-7\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-7",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\ORM\\Table-&gt;_insert                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-7 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-7\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-7",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-7 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-7\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-7",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&amp;line=2222\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-7 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-8\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-8",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/ORM/Table.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-8 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-8\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-8",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>2113                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-8 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-8\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-8",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-8 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-8\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-8",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\ORM\\Table-&gt;_processSave                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-8 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-8\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-8",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-8 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-8\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-8",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&amp;line=2113\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-8 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-9\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-9",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Connection.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-9 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-9\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-9",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>718                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-9 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-9\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-9",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-9 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-9\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-9",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-9 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-9\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-9",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-9 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-9\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-9",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Connection.php&amp;line=718\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-9 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-10\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-10",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/ORM/Table.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-10 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-10\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-10",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>1717                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-10 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-10\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-10",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-10 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-10\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-10",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Connection-&gt;transactional                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-10 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-10\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-10",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-10 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-10\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-10",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&amp;line=1717\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-10 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-11\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-11",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/ORM/Table.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-11 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-11\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-11",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>2112                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-11 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-11\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-11",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-11 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-11\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-11",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\ORM\\Table-&gt;_executeTransaction                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-11 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-11\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-11",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-11 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-11\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-11",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&amp;line=2112\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-11 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-12\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-12",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         ROOT/vendor/cakephp/debug_kit/src/ToolbarService.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-12 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-12\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-12",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>338                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-12 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-12\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-12",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-12 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-12\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-12",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\ORM\\Table-&gt;save                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-12 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-12\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-12",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-12 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-12\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-12",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/debug_kit/src/ToolbarService.php&amp;line=338\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-12 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-13\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-13",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         ROOT/vendor/cakephp/debug_kit/src/Middleware/DebugKitMiddleware.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-13 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-13\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-13",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>66                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-13 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-13\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-13",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-13 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-13\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-13",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             DebugKit\\ToolbarService-&gt;saveData                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-13 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-13\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-13",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-13 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-13\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-13",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/debug_kit/src/Middleware/DebugKitMiddleware.php&amp;line=66\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-13 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-14\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-14",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Http/Runner.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-14 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-14\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-14",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>82                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-14 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-14\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-14",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-14 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-14\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-14",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-14 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-14\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-14",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-14 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-14\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-14",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Http/Runner.php&amp;line=82\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-14 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-15\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-15",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Http/Runner.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-15 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-15\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-15",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>60                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-15 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-15\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-15",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-15 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-15\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-15",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Http\\Runner-&gt;handle                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-15 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-15\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-15",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-15 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-15\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-15",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Http/Runner.php&amp;line=60\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-15 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-16\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-16",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Http/Server.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-16 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-16\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-16",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>93                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-16 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-16\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-16",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-16 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-16\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-16",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Http\\Runner-&gt;run                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-16 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-16\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-16",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-16 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-0-16\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-0-16",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Http/Server.php&amp;line=93\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-0-16 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Statement/Statement.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>143                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             PDOStatement-&gt;execute                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-0 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-0 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-0\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-0",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Statement/Statement.php&amp;line=143\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-0 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Statement/SqliteStatement.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>38                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">
+                                                     <span class=\"stack-frame-label\">in</span>
+                                                                             Cake\\Database\\Statement\\Statement-&gt;execute                                            </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-1 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-1 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-1\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-1",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Statement/SqliteStatement.php&amp;line=38\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-1 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-file\">
+                         CORE/src/Database/Driver.php                    </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-file",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-line\">
+                             <span class=\"stack-frame-label\">at line</span>336                        </span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">at line</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-line > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-function\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-2 > .stack-frame-header > .stack-frame-header-content > .stack-function",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "9.4pt (12.6px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 9.4pt (12.6px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"stack-frame-label\">in</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-2 > .stack-frame-header > .stack-frame-header-content > .stack-function > .stack-frame-label",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#f1f1f1",
+               "contrastRatio": 3.69,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#7c7c7c",
+               "fontSize": "10.5pt (14px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<li id=\"stack-frame-1-2\" class=\"stack-frame vendor-frame\">",
+                 "target": Array [
+                   "#stack-frame-1-2",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.69 (foreground color: #7c7c7c, background color: #f1f1f1, font size: 10.5pt (14px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<a href=\"phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&amp;line=336\" class=\"stack-frame-edit\">(edit)</a>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "#stack-frame-1-2 > .stack-frame-header > .stack-frame-header-content > .stack-frame-edit",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.color",
+       "wcag2aa",
+       "wcag143",
+       "TTv5",
+       "TT13.c",
+       "EN-301-549",
+       "EN-9.1.4.3",
+       "ACT",
+       "RGAAv4",
+       "RGAA-3.2.1",
+     ],
+   },
+   Object {
+     "description": "Ensure every HTML document has a lang attribute",
+     "help": "<html> element must have a lang attribute",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.12/html-has-lang?application=playwright",
+     "id": "html-has-lang",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "messageKey": "noLang",
+             },
+             "id": "has-lang",
+             "impact": "serious",
+             "message": "The <html> element does not have a lang attribute",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   The <html> element does not have a lang attribute",
+         "html": "<html>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "html",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.language",
+       "wcag2a",
+       "wcag311",
+       "TTv5",
+       "TT11.a",
+       "EN-301-549",
+       "EN-9.3.1.1",
+       "ACT",
+       "RGAAv4",
+       "RGAA-8.3.1",
+     ],
+   },
+   Object {
+     "description": "Ensure the document has a main landmark",
+     "help": "Document should have one main landmark",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.12/landmark-one-main?application=playwright",
+     "id": "landmark-one-main",
+     "impact": "moderate",
+     "nodes": Array [
+       Object {
+         "all": Array [
+           Object {
+             "data": null,
+             "id": "page-has-main",
+             "impact": "moderate",
+             "message": "Document does not have a main landmark",
+             "relatedNodes": Array [],
+           },
+         ],
+         "any": Array [],
+         "failureSummary": "Fix all of the following:
+   Document does not have a main landmark",
+         "html": "<html>",
+         "impact": "moderate",
+         "none": Array [],
+         "target": Array [
+           "html",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.semantics",
+       "best-practice",
+     ],
+   },
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log): Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e2]:
    - link "Warning (512)" [ref=e3] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": /var/www/html/tmp/cache/ is not writable [in /var/www/html/vendor/cakephp/cakephp/src/Cache/Engine/FileEngine.php, line 466]"
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log): Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e4]:
    - link "Warning (512)" [ref=e5] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": /var/www/html/tmp/cache/persistent/ is not writable [in /var/www/html/vendor/cakephp/cakephp/src/Cache/Engine/FileEngine.php, line 466]"
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log): Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e6]:
    - link "Warning (512)" [ref=e7] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": /var/www/html/tmp/cache/models/ is not writable [in /var/www/html/vendor/cakephp/cakephp/src/Cache/Engine/FileEngine.php, line 466]"
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log) ["
  - link "function.file-put-contents" [ref=e8] [cursor=pointer]:
    - /url: https://secure.php.net/function.file-put-contents
  - text: "]: Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e9]:
    - link "Warning (2)" [ref=e10] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": file_put_contents(/var/www/html/logs/error.log) [<a href='https://secure.php.net/function.file-put-contents'>function.file-put-contents</a>]: Failed to open stream: Permission denied [in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php, line 137]"
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log) ["
  - link "function.file-put-contents" [ref=e11] [cursor=pointer]:
    - /url: https://secure.php.net/function.file-put-contents
  - text: "]: Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e12]:
    - link "Warning (512)" [ref=e13] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": Unable to emit headers. Headers sent in file=/var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php line=137 [in /var/www/html/vendor/cakephp/cakephp/src/Http/ResponseEmitter.php, line 66]"
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log) ["
  - link "function.file-put-contents" [ref=e14] [cursor=pointer]:
    - /url: https://secure.php.net/function.file-put-contents
  - text: "]: Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e15]:
    - link "Warning (2)" [ref=e16] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": Cannot modify header information - headers already sent by (output started at /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php:137) [in /var/www/html/vendor/cakephp/cakephp/src/Http/ResponseEmitter.php, line 159]"
  - text: "Warning: file_put_contents(/var/www/html/logs/error.log) ["
  - link "function.file-put-contents" [ref=e17] [cursor=pointer]:
    - /url: https://secure.php.net/function.file-put-contents
  - text: "]: Failed to open stream: Permission denied in /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php on line 137"
  - generic [ref=e18]:
    - link "Warning (2)" [ref=e19] [cursor=pointer]:
      - /url: javascript:void(0);
    - text: ": Cannot modify header information - headers already sent by (output started at /var/www/html/vendor/cakephp/cakephp/src/Log/Engine/FileLog.php:137) [in /var/www/html/vendor/cakephp/cakephp/src/Http/ResponseEmitter.php, line 192]"
  - banner [ref=e20]:
    - heading "Database Error 📋" [level=1] [ref=e21]:
      - generic [ref=e22]: Database Error
      - generic [ref=e23] [cursor=pointer]: 📋
    - generic [ref=e24]: Cake\Database\Exception\QueryException
  - generic [ref=e25]:
    - paragraph [ref=e26]:
      - strong [ref=e27]: Error
      - text: "[debug_kit] SQLSTATE[HY000]: General error: 8 attempt to write a readonly database Query: INSERT INTO requests (url, content_type, status_code, method, requested_at, id) VALUES ('/', 'text/html; charset=UTF-8', 200, 'GET', '2026-08-30 04:23:12', 'c31fc686-7852-4c23-b9ed-eeb12d6540f3')"
    - generic [ref=e28]:
      - paragraph [ref=e29]: If you are using SQL keywords as table column names, you can enable identifier quoting for your database connection in config/app.php.
      - paragraph [ref=e30]:
        - strong [ref=e31]: "SQL Query:"
      - generic [ref=e32]: INSERT INTO requests (url, content_type, status_code, method, requested_at, id) VALUES ('/', 'text/html; charset=UTF-8', 200, 'GET', '2026-08-30 04:23:12', 'c31fc686-7852-4c23-b9ed-eeb12d6540f3')
    - generic [ref=e33]:
      - text: CORE/src/Database/Driver.php at line 391
      - link "(edit)" [ref=e34] [cursor=pointer]:
        - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&line=391
      - table [ref=e35]:
        - rowgroup [ref=e36]:
          - row "387 'driver' => $this," [ref=e37]:
            - cell "387" [ref=e38]
            - cell "'driver' => $this," [ref=e39]:
              - code [ref=e41]: "'driver' => $this,"
          - row "388 'params' => $params ?? $statement->getBoundParams()," [ref=e42]:
            - cell "388" [ref=e43]
            - cell "'params' => $params ?? $statement->getBoundParams()," [ref=e44]:
              - code [ref=e46]: "'params' => $params ?? $statement->getBoundParams(),"
          - row "389 ]);" [ref=e47]:
            - cell "389" [ref=e48]
            - cell "]);" [ref=e49]:
              - code [ref=e51]: "]);"
          - row "390" [ref=e52]:
            - cell "390" [ref=e53]
            - cell [ref=e54]:
              - generic:
                - code
          - row "391 return new QueryException($loggedQuery, $exception);" [ref=e55]:
            - cell "391" [ref=e56]
            - cell "return new QueryException($loggedQuery, $exception);" [ref=e57]:
              - code [ref=e60]: return new QueryException($loggedQuery, $exception);
          - 'row "392 }" [ref=e61]':
            - cell "392" [ref=e62]
            - 'cell "}" [ref=e63]':
              - code [ref=e65]: "}"
          - row "393" [ref=e66]:
            - cell "393" [ref=e67]
            - cell [ref=e68]:
              - generic:
                - code
          - row "394 /**" [ref=e69]:
            - cell "394" [ref=e70]
            - cell "/**" [ref=e71]:
              - code [ref=e73]: /**
          - row "395 * Prepares a sql statement to be executed." [ref=e74]:
            - cell "395" [ref=e75]
            - cell "* Prepares a sql statement to be executed." [ref=e76]:
              - code [ref=e78]: "* Prepares a sql statement to be executed."
    - list [ref=e79]:
      - listitem [ref=e80]:
        - generic [ref=e81]:
          - button "▼" [ref=e82] [cursor=pointer]
          - generic [ref=e83]:
            - generic [ref=e84]: CORE/src/Database/Driver.php
            - generic [ref=e85]: at line338
            - generic [ref=e86]: in Cake\Database\Driver->createQueryException
            - link "(edit)" [ref=e87] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&line=338
        - text: 334 335 336 337 338 339 340 341 342
      - listitem [ref=e88]:
        - generic [ref=e89]:
          - button "▼" [ref=e90] [cursor=pointer]
          - generic [ref=e91]:
            - generic [ref=e92]: CORE/src/Database/Driver.php
            - generic [ref=e93]: at line320
            - generic [ref=e94]: in Cake\Database\Driver->executeStatement
            - link "(edit)" [ref=e95] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&line=320
        - text: 316 317 318 319 320 321 322 323 324
      - listitem [ref=e96]:
        - generic [ref=e97]:
          - button "▼" [ref=e98] [cursor=pointer]
          - generic [ref=e99]:
            - generic [ref=e100]: CORE/src/Database/Connection.php
            - generic [ref=e101]: at line317
            - generic [ref=e102]: in Cake\Database\Driver->run
            - link "(edit)" [ref=e103] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Connection.php&line=317
        - text: 313 314 315 316 317 318 319 320 321
      - listitem [ref=e104]:
        - generic [ref=e105]:
          - button "▼" [ref=e106] [cursor=pointer]
          - generic [ref=e107]:
            - generic [ref=e108]: CORE/src/Core/Retry/CommandRetry.php
            - generic [ref=e109]: at line71
            - generic [ref=e110]: "in Cake\\Database\\Connection->{closure:Cake\\Database\\Connection::run():317}"
            - link "(edit)" [ref=e111] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Core/Retry/CommandRetry.php&line=71
        - text: 67 68 69 70 71 72 73 74 75
      - listitem [ref=e112]:
        - generic [ref=e113]:
          - button "▼" [ref=e114] [cursor=pointer]
          - generic [ref=e115]:
            - generic [ref=e116]: CORE/src/Database/Connection.php
            - generic [ref=e117]: at line317
            - generic [ref=e118]: in Cake\Core\Retry\CommandRetry->run
            - link "(edit)" [ref=e119] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Connection.php&line=317
        - text: 313 314 315 316 317 318 319 320 321
      - listitem [ref=e120]:
        - generic [ref=e121]:
          - button "▼" [ref=e122] [cursor=pointer]
          - generic [ref=e123]:
            - generic [ref=e124]: CORE/src/Database/Query.php
            - generic [ref=e125]: at line239
            - generic [ref=e126]: in Cake\Database\Connection->run
            - link "(edit)" [ref=e127] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Query.php&line=239
        - text: 235 236 237 238 239 240 241 242 243
      - listitem [ref=e128]:
        - generic [ref=e129]:
          - button "▼" [ref=e130] [cursor=pointer]
          - generic [ref=e131]:
            - generic [ref=e132]: CORE/src/ORM/Table.php
            - generic [ref=e133]: at line2329
            - generic [ref=e134]: in Cake\Database\Query->execute
            - link "(edit)" [ref=e135] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&line=2329
        - text: 2325 2326 2327 2328 2329 2330 2331 2332 2333
      - listitem [ref=e136]:
        - generic [ref=e137]:
          - button "▼" [ref=e138] [cursor=pointer]
          - generic [ref=e139]:
            - generic [ref=e140]: CORE/src/ORM/Table.php
            - generic [ref=e141]: at line2222
            - generic [ref=e142]: in Cake\ORM\Table->_insert
            - link "(edit)" [ref=e143] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&line=2222
        - text: 2218 2219 2220 2221 2222 2223 2224 2225 2226
      - listitem [ref=e144]:
        - generic [ref=e145]:
          - button "▼" [ref=e146] [cursor=pointer]
          - generic [ref=e147]:
            - generic [ref=e148]: CORE/src/ORM/Table.php
            - generic [ref=e149]: at line2113
            - generic [ref=e150]: in Cake\ORM\Table->_processSave
            - link "(edit)" [ref=e151] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&line=2113
        - text: 2109 2110 2111 2112 2113 2114 2115 2116 2117
      - listitem [ref=e152]:
        - generic [ref=e153]:
          - button "▼" [ref=e154] [cursor=pointer]
          - generic [ref=e155]:
            - generic [ref=e156]: CORE/src/Database/Connection.php
            - generic [ref=e157]: at line718
            - generic [ref=e158]: "in Cake\\ORM\\Table->{closure:Cake\\ORM\\Table::save():2113}"
            - link "(edit)" [ref=e159] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Connection.php&line=718
        - text: 714 715 716 717 718 719 720 721 722
      - listitem [ref=e160]:
        - generic [ref=e161]:
          - button "▼" [ref=e162] [cursor=pointer]
          - generic [ref=e163]:
            - generic [ref=e164]: CORE/src/ORM/Table.php
            - generic [ref=e165]: at line1717
            - generic [ref=e166]: in Cake\Database\Connection->transactional
            - link "(edit)" [ref=e167] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&line=1717
        - text: 1713 1714 1715 1716 1717 1718 1719 1720 1721
      - listitem [ref=e168]:
        - generic [ref=e169]:
          - button "▼" [ref=e170] [cursor=pointer]
          - generic [ref=e171]:
            - generic [ref=e172]: CORE/src/ORM/Table.php
            - generic [ref=e173]: at line2112
            - generic [ref=e174]: in Cake\ORM\Table->_executeTransaction
            - link "(edit)" [ref=e175] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/ORM/Table.php&line=2112
        - text: 2108 2109 2110 2111 2112 2113 2114 2115 2116
      - listitem [ref=e176]:
        - generic [ref=e177]:
          - button "▼" [ref=e178] [cursor=pointer]
          - generic [ref=e179]:
            - generic [ref=e180]: ROOT/vendor/cakephp/debug_kit/src/ToolbarService.php
            - generic [ref=e181]: at line338
            - generic [ref=e182]: in Cake\ORM\Table->save
            - link "(edit)" [ref=e183] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/debug_kit/src/ToolbarService.php&line=338
        - text: 334 335 336 337 338 339 340 341 342
      - listitem [ref=e184]:
        - generic [ref=e185]:
          - button "▼" [ref=e186] [cursor=pointer]
          - generic [ref=e187]:
            - generic [ref=e188]: ROOT/vendor/cakephp/debug_kit/src/Middleware/DebugKitMiddleware.php
            - generic [ref=e189]: at line66
            - generic [ref=e190]: in DebugKit\ToolbarService->saveData
            - link "(edit)" [ref=e191] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/debug_kit/src/Middleware/DebugKitMiddleware.php&line=66
        - text: 62 63 64 65 66 67 68 69 70
      - listitem [ref=e192]:
        - generic [ref=e193]:
          - button "▼" [ref=e194] [cursor=pointer]
          - generic [ref=e195]:
            - generic [ref=e196]: CORE/src/Http/Runner.php
            - generic [ref=e197]: at line82
            - generic [ref=e198]: in DebugKit\Middleware\DebugKitMiddleware->process
            - link "(edit)" [ref=e199] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Http/Runner.php&line=82
        - text: 78 79 80 81 82 83 84 85 86
      - listitem [ref=e200]:
        - generic [ref=e201]:
          - button "▼" [ref=e202] [cursor=pointer]
          - generic [ref=e203]:
            - generic [ref=e204]: CORE/src/Http/Runner.php
            - generic [ref=e205]: at line60
            - generic [ref=e206]: in Cake\Http\Runner->handle
            - link "(edit)" [ref=e207] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Http/Runner.php&line=60
        - text: 56 57 58 59 60 61 62 63 64
      - listitem [ref=e208]:
        - generic [ref=e209]:
          - button "▼" [ref=e210] [cursor=pointer]
          - generic [ref=e211]:
            - generic [ref=e212]: CORE/src/Http/Server.php
            - generic [ref=e213]: at line93
            - generic [ref=e214]: in Cake\Http\Runner->run
            - link "(edit)" [ref=e215] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Http/Server.php&line=93
        - text: 89 90 91 92 93 94 95 96 97
      - listitem [ref=e216]:
        - generic [ref=e217]:
          - button "▼" [ref=e218] [cursor=pointer]
          - generic [ref=e219]:
            - generic [ref=e220]: ROOT/webroot/index.php
            - generic [ref=e221]: at line37
            - generic [ref=e222]: in Cake\Http\Server->run
            - link "(edit)" [ref=e223] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/webroot/index.php&line=37
        - text: 33 34 35 36 37 38
      - listitem [ref=e224]:
        - generic [ref=e225]:
          - button "▼" [ref=e226] [cursor=pointer]
          - generic [ref=e228]: "[main]"
    - generic [ref=e229]:
      - generic [ref=e230]: Caused by
      - text: "SQLSTATE[HY000]: General error: 8 attempt to write a readonly database"
      - generic [ref=e231]: PDOException
    - generic [ref=e232]:
      - text: CORE/src/Database/Statement/Statement.php at line 143
      - link "(edit)" [ref=e233] [cursor=pointer]:
        - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Statement/Statement.php&line=143
      - table [ref=e234]:
        - rowgroup [ref=e235]:
          - row "139 * @inheritDoc" [ref=e236]:
            - cell "139" [ref=e237]
            - cell "* @inheritDoc" [ref=e238]:
              - code [ref=e240]: "* @inheritDoc"
          - row "140 */" [ref=e241]:
            - cell "140" [ref=e242]
            - cell "*/" [ref=e243]:
              - code [ref=e245]: "*/"
          - 'row "141 public function execute(?array $params = null): bool" [ref=e246]':
            - cell "141" [ref=e247]
            - 'cell "public function execute(?array $params = null): bool" [ref=e248]':
              - code [ref=e250]: "public function execute(?array $params = null): bool"
          - 'row "142 {" [ref=e251]':
            - cell "142" [ref=e252]
            - 'cell "{" [ref=e253]':
              - code [ref=e255]: "{"
          - row "143 return $this->statement->execute($params);" [ref=e256]:
            - cell "143" [ref=e257]
            - cell "return $this->statement->execute($params);" [ref=e258]:
              - code [ref=e261]: return $this->statement->execute($params);
          - 'row "144 }" [ref=e262]':
            - cell "144" [ref=e263]
            - 'cell "}" [ref=e264]':
              - code [ref=e266]: "}"
          - row "145" [ref=e267]:
            - cell "145" [ref=e268]
            - cell [ref=e269]:
              - generic:
                - code
          - row "146 /**" [ref=e270]:
            - cell "146" [ref=e271]
            - cell "/**" [ref=e272]:
              - code [ref=e274]: /**
          - row "147 * @inheritDoc" [ref=e275]:
            - cell "147" [ref=e276]
            - cell "* @inheritDoc" [ref=e277]:
              - code [ref=e279]: "* @inheritDoc"
    - list [ref=e280]:
      - listitem [ref=e281]:
        - generic [ref=e282]:
          - button "▼" [ref=e283] [cursor=pointer]
          - generic [ref=e284]:
            - generic [ref=e285]: CORE/src/Database/Statement/Statement.php
            - generic [ref=e286]: at line143
            - generic [ref=e287]: in PDOStatement->execute
            - link "(edit)" [ref=e288] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Statement/Statement.php&line=143
        - text: 139 140 141 142 143 144 145 146 147
      - listitem [ref=e289]:
        - generic [ref=e290]:
          - button "▼" [ref=e291] [cursor=pointer]
          - generic [ref=e292]:
            - generic [ref=e293]: CORE/src/Database/Statement/SqliteStatement.php
            - generic [ref=e294]: at line38
            - generic [ref=e295]: in Cake\Database\Statement\Statement->execute
            - link "(edit)" [ref=e296] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Statement/SqliteStatement.php&line=38
        - text: 34 35 36 37 38 39 40 41 42
      - listitem [ref=e297]:
        - generic [ref=e298]:
          - button "▼" [ref=e299] [cursor=pointer]
          - generic [ref=e300]:
            - generic [ref=e301]: CORE/src/Database/Driver.php
            - generic [ref=e302]: at line336
            - generic [ref=e303]: in Cake\Database\Statement\SqliteStatement->execute
            - link "(edit)" [ref=e304] [cursor=pointer]:
              - /url: phpstorm://open?file=/var/www/html/vendor/cakephp/cakephp/src/Database/Driver.php&line=336
        - text: 332 333 334 335 336 337 338 339 340
      - listitem [ref=e305]:
        - generic [ref=e306]:
          - button "▼" [ref=e307] [cursor=pointer]
          - generic [ref=e309]: "[main]"
    - paragraph [ref=e310]:
      - text: If you want to customize this error message, create
      - emphasis [ref=e311]: templates/Error/pdo_error.php
```

# Test source

```ts
  1  | import { test, expect } from './fixtures/base';
  2  | import AxeBuilder from '@axe-core/playwright';
  3  | 
  4  | test.describe('Accessibility Scans', () => {
  5  |     test('Calculator page should not have any automatically detectable accessibility issues', async ({ page, calculatorPage }) => {
  6  |         await calculatorPage.goto();
  7  |         
  8  |         const accessibilityScanResults = await new AxeBuilder({ page })
  9  |             .disableRules(['frame-title', 'region'])
  10 |             .analyze();
  11 |         
> 12 |         expect(accessibilityScanResults.violations).toEqual([]);
     |                                                     ^ Error: expect(received).toEqual(expected) // deep equality
  13 |     });
  14 | });
  15 | 
```