import { proposalTemplateContent, proposalTemplateFilename } from './proposalTemplate';

test('proposal template includes key sections and filename', () => {
  expect(proposalTemplateFilename).toBe('project-proposal-template.doc');
  expect(proposalTemplateContent).toContain('Project Proposal Template');
  expect(proposalTemplateContent).toContain('Project Overview');
  expect(proposalTemplateContent).toContain('Objectives');
  expect(proposalTemplateContent).toContain('Timeline');
  expect(proposalTemplateContent).toContain('Approval');
});
