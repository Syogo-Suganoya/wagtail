import $ from 'jquery';

import './task-chooser-modal';

describe('task-chooser-modal', () => {
  let modal;

  beforeEach(() => {
    document.body.innerHTML = `
      <form class="task-search"></form>
      <button type="button" class="task-choice" data-chooser-modal-choice-url="/chosen/1/">Button choice</button>
      <a class="task-choice" href="/chosen/2/">Link choice</a>`;

    modal = { loadUrl: jest.fn(), body: $(document.body) };
    window.TASK_CHOOSER_MODAL_ONLOAD_HANDLERS.chooser(modal, {});
  });

  it('should load the URL from the data attribute for button choices', () => {
    document.querySelector('button.task-choice').click();
    expect(modal.loadUrl).toHaveBeenCalledWith('/chosen/1/');
  });

  it('should load the URL from the href for link choices', () => {
    document.querySelector('a.task-choice').click();
    expect(modal.loadUrl).toHaveBeenCalledWith('http://localhost/chosen/2/');
  });
});
