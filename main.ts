import { App, Editor, MarkdownView, Modal, Notice, Plugin, PluginSettingTab, Setting, Menu, TFile, moment } from 'obsidian';


interface Translations {

    toggleAutoInsert: string;
    clearLogs: string;
    

    logsCleared: string;
    logsClearError: string;
    autoInsertActivated: string;
    autoInsertActivatedWithText: string;
    autoInsertDeactivated: string;
    presetSaved: string;
    presetApplied: string;
    presetDeleted: string;
    textInserted: string;
    

    additionalFunctions: string;
    autoInsertLabel: string;
    hotkeyLabel: string;
    hotkeyNotAssigned: string;
    hotkeyPressKeys: string;
    addBackgroundLabel: string;
    backgroundFullRowLabel: string;
    stretchBackgroundLabel: string;
    reusableAutoInsertLabel: string;
    presetsLabel: string;
    savePresetTooltip: string;
    selectPresetTooltip: string;
    buttonOk: string;
    buttonCancel: string;
    clearTooltip: string;
    

    selectPreset: string;
    emptyPresets: string;
    buttonClose: string;
    deletePresetTooltip: string;
    

    settingsTitle: string;
    hotkeySettingName: string;
    hotkeySettingDesc: string;
    hotkeySettingPlaceholder: string;
    savedDataTitle: string;
    deleteButton: string;
    

    contextMenuTitle: string;
    

    presetName: string;
}

const translations: { [key: string]: Translations } = {
    en: {

        toggleAutoInsert: 'Toggle auto-insert',
        clearLogs: 'Clear debug.log',
        

        logsCleared: 'Logs cleared',
        logsClearError: 'Error clearing logs',
        autoInsertActivated: 'Auto-insert activated',
        autoInsertActivatedWithText: 'Auto-insert activated: "{text}"',
        autoInsertDeactivated: 'Auto-insert deactivated',
        presetSaved: 'Preset "{name}" saved',
        presetApplied: 'Preset "{name}" applied',
        presetDeleted: 'Preset deleted',
        textInserted: 'Inserted: {text}',
        

        additionalFunctions: 'Additional table functions',
        autoInsertLabel: 'Auto-insert:',
        hotkeyLabel: 'Hotkey:',
        hotkeyNotAssigned: 'Not assigned',
        hotkeyPressKeys: 'Press keys...',
        addBackgroundLabel: 'Add background:',
        backgroundFullRowLabel: 'Apply background to full row:',
        stretchBackgroundLabel: 'Stretch background to full cell:',
        reusableAutoInsertLabel: 'Reusable auto-insert:',
        presetsLabel: 'Presets:',
        savePresetTooltip: 'Save preset',
        selectPresetTooltip: 'Select preset',
        buttonOk: 'OK',
        buttonCancel: 'Cancel',
        clearTooltip: 'Clear',
        

        selectPreset: 'Select preset',
        emptyPresets: 'empty',
        buttonClose: 'Close',
        deletePresetTooltip: 'Delete preset',
        

        settingsTitle: 'Tables Plus Settings',
        hotkeySettingName: 'Hotkey for auto-insert',
        hotkeySettingDesc: 'Configure hotkey via Obsidian → Settings → Hotkeys → Tables Plus → Toggle auto-insert',
        hotkeySettingPlaceholder: 'Use hotkey settings',
        savedDataTitle: 'Saved auto-insert data:',
        deleteButton: 'Delete',
        

        contextMenuTitle: 'Additional functions',
        

        presetName: 'Preset {id}'
    },
    ru: {

        toggleAutoInsert: 'Переключить автовставку',
        clearLogs: 'Очистить логи debug.log',
        

        logsCleared: 'Логи очищены',
        logsClearError: 'Ошибка при очистке логов',
        autoInsertActivated: 'Автовставка активирована',
        autoInsertActivatedWithText: 'Автовставка активирована: "{text}"',
        autoInsertDeactivated: 'Автовставка выключена',
        presetSaved: 'Пресет "{name}" сохранен',
        presetApplied: 'Пресет "{name}" применен',
        presetDeleted: 'Пресет удален',
        textInserted: 'Вставлено: {text}',
        

        additionalFunctions: 'Дополнительные функции таблиц',
        autoInsertLabel: 'Автовставка:',
        hotkeyLabel: 'Сочетание клавиш:',
        hotkeyNotAssigned: 'Не назначено',
        hotkeyPressKeys: 'Нажмите клавиши...',
        addBackgroundLabel: 'Добавить фон:',
        backgroundFullRowLabel: 'Ставить фон на всю строку:',
        stretchBackgroundLabel: 'Растягивать фон во всю ячейку:',
        reusableAutoInsertLabel: 'Многоразовая автовставка:',
        presetsLabel: 'Пресеты:',
        savePresetTooltip: 'Сохранить пресет',
        selectPresetTooltip: 'Выбрать пресет',
        buttonOk: 'ОК',
        buttonCancel: 'Отмена',
        clearTooltip: 'Очистить',
        

        selectPreset: 'Выберите пресет',
        emptyPresets: 'пусто',
        buttonClose: 'Закрыть',
        deletePresetTooltip: 'Удалить пресет',
        

        settingsTitle: 'Настройки Tables Plus',
        hotkeySettingName: 'Горячая клавиша для автовставки',
        hotkeySettingDesc: 'Настройте горячую клавишу через Obsidian → Настройки → Горячие клавиши → Tables Plus → Переключить автовставку',
        hotkeySettingPlaceholder: 'Используйте настройки горячих клавиш',
        savedDataTitle: 'Сохраненные данные автовставки:',
        deleteButton: 'Удалить',
        

        contextMenuTitle: 'Доп. функции',
        

        presetName: 'Preset {id}'
    }
};

function t(key: keyof Translations, replacements?: { [key: string]: string }): string {
    const locale = moment.locale();
    const lang = locale.toLowerCase().startsWith('ru') ? 'ru' : 'en';
    let text = translations[lang]?.[key] || translations['en'][key] || key;
    
    if (replacements) {
        Object.keys(replacements).forEach(placeholder => {
            text = text.replace(`{${placeholder}}`, replacements[placeholder]);
        });
    }
    
    return text;
}

interface Preset {
    id: number;
    name: string;
    autoInsertText: string;
    hotkey: string;
    backgroundColor: string;
    backgroundColorEnabled: boolean;
    backgroundFullRow: boolean;
    reusableAutoInsert: boolean;
}

interface TablePlusSettings {
    hotkey: string;
    autoInsertData: { [key: string]: string };
    backgroundColorData: { [key: string]: string };
    backgroundColorEnabled: { [key: string]: boolean };
    backgroundFullRow: { [key: string]: boolean };
    reusableAutoInsert: { [key: string]: boolean };
    stretchBackgroundInCell: boolean;
    presets: Preset[];
}

const DEFAULT_SETTINGS: TablePlusSettings = {
    hotkey: '',
    autoInsertData: {},
    backgroundColorData: {},
    backgroundColorEnabled: {},
    backgroundFullRow: {},
    reusableAutoInsert: {},
    stretchBackgroundInCell: true,
    presets: []
}

export default class TablePlusPlugin extends Plugin {
    settings: TablePlusSettings;
    autoInsertActive: boolean = false;
    currentAutoInsertText: string = '';
    currentBackgroundColor: string = '';
    currentBackgroundColorEnabled: boolean = false;
    currentBackgroundFullRow: boolean = false;
    currentReusableAutoInsert: boolean = false;
    isRecordingHotkey: boolean = false;
    lastContextMenuWasInEditor: boolean = false;
    loggingEnabled: boolean = false;
    

    async log(message: string, data?: any) {
        if (!this.loggingEnabled) return;
        const timestamp = new Date().toISOString();
        const logMessage = `[${timestamp}] ${message}`;
        
        console.log(logMessage, data || '');
        

        try {
            const logPath = this.app.vault.configDir + '/plugins/tables plus/debug.log';
            let existingLog = '';
            
            try {
                existingLog = await this.app.vault.adapter.read(logPath);
            } catch (e) {

            }
            
            const newLogEntry = `${logMessage}${data ? ' ' + JSON.stringify(data, null, 2) : ''}\n`;
            await this.app.vault.adapter.write(logPath, existingLog + newLogEntry);
        } catch (e) {
            console.error('Ошибка записи лога:', e);
        }
    }

    async onload() {
        await this.loadSettings();
        this.loggingEnabled = false;
        await this.log('=== ПЛАГИН ЗАГРУЖЕН ===');
        await this.log('Загруженные настройки:', this.settings);


        this.addCommand({
            id: 'toggle-auto-insert',
            name: t('toggleAutoInsert'),
            callback: () => {
                this.toggleAutoInsert();
            }
        });
        
        this.addCommand({
            id: 'tables-plus-log-on',
            name: 'Log on',
            callback: async () => {
                if (this.loggingEnabled) {
                    new Notice('Logging is already enabled for this session');
                    return;
                }
                this.loggingEnabled = true;
                new Notice('Tables Plus logging enabled for this session');
                await this.log('=== ЛОГИРОВАНИЕ ВКЛЮЧЕНО НА ЭТУ СЕССИЮ ===');
            }
        });
        

        this.addCommand({
            id: 'clear-logs',
            name: t('clearLogs'),
            callback: async () => {
                try {
                    const logPath = this.app.vault.configDir + '/plugins/tables plus/debug.log';
                    await this.app.vault.adapter.write(logPath, '=== ЛОГ ОЧИЩЕН ===\n');
                    new Notice(t('logsCleared'));
                } catch (e) {
                    new Notice(t('logsClearError'));
                }
            }
        });
        

        this.addCommand({
            id: 'open-additional-functions',
            name: 'Open additional table functions',
            callback: () => {
                const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
                new AdditionalFunctionsModal(this.app, this, activeView?.file || null).open();
            }
        });


        this.registerDomEvent(document, 'contextmenu', (evt: MouseEvent) => {
            const target = evt.target as HTMLElement;
            const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
            

            if (activeView) {
                const editorElement = activeView.contentEl.querySelector('.cm-editor, .markdown-source-view');
                if (editorElement && editorElement.contains(target)) {
                    this.lastContextMenuWasInEditor = true;
                } else {
                    this.lastContextMenuWasInEditor = false;
                }
            } else {
                this.lastContextMenuWasInEditor = false;
            }
        });


        const menuObserver = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                mutation.addedNodes.forEach((node) => {
                    if (node instanceof HTMLElement && node.classList.contains('menu')) {

                        if (this.lastContextMenuWasInEditor && !node.querySelector('.table-plus-menu-item')) {

                            this.lastContextMenuWasInEditor = false;
                            

                            const separator = document.createElement('div');
                            separator.className = 'menu-separator';
                            separator.style.marginLeft = '1px';
                            separator.style.marginRight = '1px';
                            

                            const menuItem = document.createElement('div');
                            menuItem.className = 'menu-item table-plus-menu-item';
                            menuItem.style.marginLeft = '6px';
                            menuItem.style.marginRight = '5px';
                            menuItem.style.marginTop = '0px';
                            menuItem.style.marginBottom = '5px';
                            

                            const iconDiv = document.createElement('div');
                            iconDiv.className = 'menu-item-icon';
                            

                            const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                                <circle cx="12" cy="12" r="3"></circle>
                            </svg>`;
                            iconDiv.innerHTML = svg;
                            

                            const titleDiv = document.createElement('div');
                            titleDiv.className = 'menu-item-title';
                            titleDiv.textContent = t('contextMenuTitle');
                            

                            menuItem.appendChild(iconDiv);
                            menuItem.appendChild(titleDiv);
                            

                            node.appendChild(separator);
                            node.appendChild(menuItem);
                            

                            menuItem.addEventListener('click', () => {

                                node.remove();
                                

                                const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
                                new AdditionalFunctionsModal(this.app, this, activeView?.file || null).open();
                            });
                            

                            menuItem.addEventListener('mouseenter', () => {

                                node.querySelectorAll('.menu-item').forEach(item => {
                                    item.classList.remove('selected');
                                });

                                menuItem.classList.add('selected');
                            });
                            

                            menuItem.addEventListener('mouseleave', () => {
                                menuItem.classList.remove('selected');
                            });
                        }
                    }
                });
            }
        });
        

        menuObserver.observe(document.body, {
            childList: true,
            subtree: true
        });
        

        (this as any).menuObserver = menuObserver;


        const keydownHandler = this.registerDomEvent(window as any, 'keydown', async (evt: KeyboardEvent) => {

            const modifiers = [];
            if (evt.ctrlKey) modifiers.push('Ctrl');
            if (evt.shiftKey) modifiers.push('Shift');
            if (evt.altKey) modifiers.push('Alt');
            if (evt.metaKey) modifiers.push('Meta');
            

            if (modifiers.length > 0 && !['Control', 'Shift', 'Alt', 'Meta'].includes(evt.key)) {
                let key = evt.key;
                if (key === ' ') key = 'Space';
                if (key.length === 1) key = key.toUpperCase();
                const pressedHotkey = [...modifiers, key].join('+');
                
                await this.log('🔑 KEYDOWN EVENT:', {
                    pressed: pressedHotkey,
                    isRecording: this.isRecordingHotkey,
                    expected: this.settings.hotkey,
                    hasExpected: !!this.settings.hotkey,
                    match: pressedHotkey === this.settings.hotkey
                });
            }
            

            if (this.isRecordingHotkey) {
                return;
            }
            

            if (!this.settings.hotkey) {
                return;
            }
            

            if (['Control', 'Shift', 'Alt', 'Meta'].includes(evt.key)) {
                return;
            }
            
            let key = evt.key;
            if (key === ' ') key = 'Space';
            if (key.length === 1) key = key.toUpperCase();
            
            const pressedHotkey = [...modifiers, key].join('+');
            

            if (pressedHotkey === this.settings.hotkey) {
                await this.log('✓ СОВПАДЕНИЕ! Вызываем toggleAutoInsert()');
                evt.preventDefault();
                evt.stopPropagation();
                this.toggleAutoInsert();
            }
        }, { capture: true });
        
        await this.log('✓ Обработчик горячей клавиши зарегистрирован на WINDOW');


        this.registerDomEvent(document, 'click', (evt: MouseEvent) => {
            if (!this.autoInsertActive) return;
            
            this.log('Клик при активной автовставке');
            
            const target = evt.target as HTMLElement;
            const activeView = this.app.workspace.getActiveViewOfType(MarkdownView);
            
            if (!activeView) {
                this.log('Нет активного MarkdownView');
                return;
            }
            

            setTimeout(() => {
                const editor = activeView.editor;
                const cursor = editor.getCursor();
                const line = editor.getLine(cursor.line);
                
                this.log('Позиция курсора и проверка таблицы:', {
                    line: cursor.line,
                    lineContent: line,
                    isInTable: this.isInTable(line),
                    currentAutoInsertText: this.currentAutoInsertText
                });
                

                if (this.isInTable(line) && this.currentAutoInsertText) {

                    if (!this.currentReusableAutoInsert) {


                        let leftPipe = line.lastIndexOf('|', cursor.ch - 1);
                        let rightPipe = line.indexOf('|', cursor.ch);
                        
                        if (leftPipe === -1) leftPipe = 0;
                        if (rightPipe === -1) rightPipe = line.length;
                        

                        const cellContent = line.substring(leftPipe + 1, rightPipe).trim();
                        

                        if (cellContent !== '') {

                            const newLine = line.substring(0, leftPipe + 1) + ' ' + line.substring(rightPipe);
                            editor.setLine(cursor.line, newLine);

                            editor.setCursor({ line: cursor.line, ch: leftPipe + 2 });
                            this.log('✓ Ячейка очищена (одноразовая вставка, ячейка была не пустая)');
                            return;
                        }
                    }
                    

                    let textToInsert = this.currentAutoInsertText;
                    
                    if (this.currentBackgroundColorEnabled && this.currentBackgroundColor) {

                        let styles = `background-color: ${this.currentBackgroundColor}`;
                        

                        if (this.settings.stretchBackgroundInCell) {
                            styles += `; display: block; width: 100%; box-sizing: border-box`;
                        }
                        

                        textToInsert = `<span style="${styles}">${this.currentAutoInsertText}</span>`;
                    }
                    

                    editor.replaceSelection(textToInsert);
                    

                    if (this.currentBackgroundColorEnabled && this.currentBackgroundColor && this.currentBackgroundFullRow) {

                        setTimeout(() => {
                            if (!this.isRowFullyColored(editor, cursor.line, this.currentBackgroundColor)) {
                                this.applyBackgroundToRow(editor, cursor.line, this.currentBackgroundColor);
                                this.log('✓ Строка окрашена полностью');
                            } else {
                                this.log('ℹ Строка уже полностью окрашена, пропускаем');
                            }
                        }, 10);
                    } else if (!this.currentBackgroundColorEnabled) {

                        setTimeout(() => {
                            this.removeBackgroundFromRow(editor, cursor.line, this.currentBackgroundColor);
                        }, 10);
                    }
                    
                    this.log('✓ Текст вставлен:', {
                        text: textToInsert,
                        withBackground: this.currentBackgroundColorEnabled,
                        fullRow: this.currentBackgroundFullRow
                    });
                    new Notice(t('textInserted', { text: this.currentAutoInsertText }));
                } else {
                    this.log('✗ Вставка не выполнена - не в таблице или текст пустой');
                }
            }, 50);
        });


        this.addSettingTab(new TablePlusSettingTab(this.app, this));
    }

    onunload() {

        if ((this as any).menuObserver) {
            (this as any).menuObserver.disconnect();
        }
        this.loggingEnabled = false;
    }

    async loadSettings() {
        this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
        await this.log('Настройки загружены из data.json:', this.settings);
    }

    async saveSettings() {
        await this.log('Сохранение настроек:', this.settings);
        await this.saveData(this.settings);
        await this.log('✓ Настройки сохранены');
    }

    toggleAutoInsert() {
        this.autoInsertActive = !this.autoInsertActive;
        
        this.log('toggleAutoInsert вызван', {
            autoInsertActive: this.autoInsertActive,
            hotkey: this.settings.hotkey
        });
        
        if (this.autoInsertActive) {
            const activeFile = this.app.workspace.getActiveFile();
            if (activeFile) {
                this.currentAutoInsertText = this.settings.autoInsertData[activeFile.path] || '';
                this.currentBackgroundColor = this.settings.backgroundColorData[activeFile.path] || '';
                this.currentBackgroundColorEnabled = this.settings.backgroundColorEnabled[activeFile.path] || false;
                this.currentBackgroundFullRow = this.settings.backgroundFullRow[activeFile.path] || false;
                this.currentReusableAutoInsert = this.settings.reusableAutoInsert[activeFile.path] ?? false;
                this.log('Активация автовставки для файла:', {
                    filePath: activeFile.path,
                    text: this.currentAutoInsertText,
                    backgroundColor: this.currentBackgroundColor,
                    backgroundColorEnabled: this.currentBackgroundColorEnabled,
                    backgroundFullRow: this.currentBackgroundFullRow,
                    reusableAutoInsert: this.currentReusableAutoInsert
                });
                if (this.currentAutoInsertText) {
                    new Notice("🟢 " + t('autoInsertActivatedWithText', { text: this.currentAutoInsertText }));
                } else {
                    new Notice("🟡 " + t('autoInsertActivated'));
                }
            } else {
                this.log('Активация автовставки без файла');
                new Notice("🟣 " + t('autoInsertActivated'));
            }
        } else {
            this.log('Автовставка выключена');
            new Notice("🔴 " + t('autoInsertDeactivated'));
        }
    }

    isInTable(line: string): boolean {

        return line.includes('|');
    }

    isTableElement(element: HTMLElement): boolean {

        let current = element;
        while (current && current !== document.body) {

            if (current.tagName === 'TABLE' || 
                current.tagName === 'TD' || 
                current.tagName === 'TH' || 
                current.tagName === 'TR' ||
                current.classList.contains('table-wrapper') ||
                current.classList.contains('table-cell-wrapper') ||
                current.classList.contains('markdown-preview-view') && current.querySelector('table') ||
                (current.classList.contains('cm-line') && current.textContent?.includes('|'))) {
                return true;
            }
            current = current.parentElement as HTMLElement;
        }
        return false;
    }

    isTableCell(element: HTMLElement): boolean {

        let current = element;
        while (current && current !== document.body) {
            if (current.tagName === 'TD' || current.tagName === 'TH' || 
                current.classList.contains('table-cell-wrapper') ||
                (current.classList.contains('cm-line') && current.textContent?.includes('|'))) {
                return true;
            }
            current = current.parentElement as HTMLElement;
        }
        return false;
    }

    isRowFullyColored(editor: Editor, lineNumber: number, color: string): boolean {
        const line = editor.getLine(lineNumber);
        if (!this.isInTable(line)) return false;
        
        const parts = line.split('|');
        

        for (let i = 1; i < parts.length - 1; i++) {
            const trimmed = parts[i].trim();
            

            if (trimmed === '') continue;
            

            if (!parts[i].includes(`background-color: ${color}`)) {
                return false;
            }
        }
        
        return true;
    }

    applyBackgroundToRow(editor: Editor, lineNumber: number, color: string) {
        const line = editor.getLine(lineNumber);
        if (!this.isInTable(line)) return;
        

        const parts = line.split('|');
        

        let styles = `background-color: ${color}`;
        if (this.settings.stretchBackgroundInCell) {
            styles += `; display: block; width: 100%; box-sizing: border-box`;
        }
        

        const processedParts = parts.map((part, index) => {

            if (index === 0 || index === parts.length - 1) {
                return part;
            }
            
            const trimmed = part.trim();
            

            if (trimmed === '') {
                return part;
            }
            

            if (part.includes('background-color:')) {
                return part;
            }
            

            const leadingSpaces = part.match(/^\s*/)?.[0] || '';
            const trailingSpaces = part.match(/\s*$/)?.[0] || '';
            

            return `${leadingSpaces}<span style="${styles}">${trimmed}</span>${trailingSpaces}`;
        });
        

        const newLine = processedParts.join('|');
        

        editor.setLine(lineNumber, newLine);
    }

    removeBackgroundFromRow(editor: Editor, lineNumber: number, color: string) {
        const line = editor.getLine(lineNumber);
        if (!this.isInTable(line)) return;
        

        const regex = new RegExp(`<span style="background-color: ${color.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}">([^<]+)</span>`, 'g');
        

        const newLine = line.replace(regex, '$1');
        

        if (newLine !== line) {
            editor.setLine(lineNumber, newLine);
        }
    }
}

class AdditionalFunctionsModal extends Modal {
    plugin: TablePlusPlugin;
    file: TFile | null;
    autoInsertText: string = '';
    backgroundColor: string = '#404040';
    backgroundColorEnabled: boolean = false;
    backgroundFullRow: boolean = false;
    reusableAutoInsert: boolean = false;

    constructor(app: App, plugin: TablePlusPlugin, file: TFile | null) {
        super(app);
        this.plugin = plugin;
        this.file = file;
        
        if (file) {
            this.autoInsertText = this.plugin.settings.autoInsertData[file.path] || '';
            this.backgroundColor = this.plugin.settings.backgroundColorData[file.path] || '#404040';
            this.backgroundColorEnabled = this.plugin.settings.backgroundColorEnabled[file.path] || false;
            this.backgroundFullRow = this.plugin.settings.backgroundFullRow[file.path] || false;
            this.reusableAutoInsert = this.plugin.settings.reusableAutoInsert[file.path] ?? false;
        }
    }

    onOpen() {
        const {contentEl, modalEl} = this;
        

        modalEl.addClass('tables-plus-modal-container');
        

        const closeButton = modalEl.querySelector('.modal-close-button');
        if (closeButton) {
            (closeButton as HTMLElement).style.display = 'none';
        }
        
        contentEl.empty();
        contentEl.addClass('tables-plus-modal');

        contentEl.createEl('h2', {text: t('additionalFunctions')});


        const autoInsertRow = contentEl.createDiv({cls: 'tables-plus-row'});
        autoInsertRow.createEl('label', {text: t('autoInsertLabel'), cls: 'tables-plus-label'});
        
        const autoInsertWrapper = autoInsertRow.createDiv({cls: 'tables-plus-input-wrapper'});
        const autoInsertInput = autoInsertWrapper.createEl('input', {
            type: 'text',
            value: this.autoInsertText,
            cls: 'tables-plus-input'
        });
        
        autoInsertInput.addEventListener('input', (e) => {
            this.autoInsertText = (e.target as HTMLInputElement).value;
        });


        const hotkeyRow = contentEl.createDiv({cls: 'tables-plus-row'});
        hotkeyRow.createEl('label', {text: t('hotkeyLabel'), cls: 'tables-plus-label'});
        
        const hotkeyWrapper = hotkeyRow.createDiv({cls: 'tables-plus-input-wrapper'});
        const hotkeyDisplay = hotkeyWrapper.createEl('input', {
            type: 'text',
            value: this.plugin.settings.hotkey || t('hotkeyNotAssigned'),
            cls: 'tables-plus-input tables-plus-hotkey'
        });
        hotkeyDisplay.setAttribute('readonly', 'true');
        
        let isRecording = false;
        
        const startRecording = () => {
            if (isRecording) return;
            isRecording = true;
            this.plugin.isRecordingHotkey = true;
            this.plugin.log('Начата запись горячей клавиши - глобальный обработчик заблокирован');
            hotkeyDisplay.value = t('hotkeyPressKeys');
            hotkeyDisplay.addClass('recording');
            hotkeyDisplay.focus();
        };
        
        const stopRecording = (hotkey?: string) => {
            isRecording = false;
            if (hotkey) {
                hotkeyDisplay.value = hotkey;
                this.plugin.settings.hotkey = hotkey;
            } else {
                hotkeyDisplay.value = this.plugin.settings.hotkey || t('hotkeyNotAssigned');
            }
            hotkeyDisplay.removeClass('recording');
            

            setTimeout(() => {
                this.plugin.isRecordingHotkey = false;
                this.plugin.log('Запись горячей клавиши завершена - глобальный обработчик разблокирован (с задержкой)');
            }, 100);
        };
        
        hotkeyDisplay.addEventListener('click', () => {
            startRecording();
        });
        
        hotkeyDisplay.addEventListener('keydown', (e: KeyboardEvent) => {
            if (!isRecording) return;
            
            e.preventDefault();
            e.stopPropagation();
            

            if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) {
                return;
            }
            

            if (e.key === 'Escape') {
                this.plugin.log('Назначение горячей клавиши отменено');
                stopRecording();
                return;
            }
            

            const modifiers = [];
            if (e.ctrlKey) modifiers.push('Ctrl');
            if (e.shiftKey) modifiers.push('Shift');
            if (e.altKey) modifiers.push('Alt');
            if (e.metaKey) modifiers.push('Meta');
            
            let key = e.key;

            if (key === ' ') key = 'Space';
            if (key.length === 1) key = key.toUpperCase();
            
            const hotkey = [...modifiers, key].join('+');
            this.plugin.log('Назначена горячая клавиша:', hotkey);
            this.plugin.log('Горячая клавиша временно сохранена в this.plugin.settings.hotkey');
            stopRecording(hotkey);
        });
        
        hotkeyDisplay.addEventListener('blur', () => {
            if (isRecording) {
                setTimeout(() => stopRecording(), 100);
            }
        });
        

        const clearButton = hotkeyWrapper.createEl('button', {
            text: '✕',
            cls: 'tables-plus-clear-btn'
        });
        clearButton.title = t('clearTooltip');
        
        clearButton.addEventListener('click', () => {
            this.plugin.settings.hotkey = '';
            hotkeyDisplay.value = t('hotkeyNotAssigned');
        });


        const backgroundRow = contentEl.createDiv({cls: 'tables-plus-row'});
        backgroundRow.createEl('label', {text: t('addBackgroundLabel'), cls: 'tables-plus-label'});
        
        const backgroundWrapper = backgroundRow.createDiv({cls: 'tables-plus-input-wrapper'});
        const colorPicker = backgroundWrapper.createEl('input', {
            type: 'color',
            value: this.backgroundColor,
            cls: 'tables-plus-input tables-plus-color-picker'
        });
        
        colorPicker.addEventListener('input', (e) => {
            this.backgroundColor = (e.target as HTMLInputElement).value;
        });
        
        const checkbox = backgroundWrapper.createEl('input', {
            type: 'checkbox',
            cls: 'tables-plus-checkbox'
        });
        checkbox.checked = this.backgroundColorEnabled;
        
        checkbox.addEventListener('change', (e) => {
            this.backgroundColorEnabled = (e.target as HTMLInputElement).checked;

            fullRowCheckbox.disabled = !this.backgroundColorEnabled;
            if (!this.backgroundColorEnabled) {
                fullRowCheckbox.checked = false;
                this.backgroundFullRow = false;
                fullRowLabel.addClass('tables-plus-label-disabled');
            } else {
                fullRowLabel.removeClass('tables-plus-label-disabled');
            }
        });


        const fullRowRow = contentEl.createDiv({cls: 'tables-plus-row'});
        const fullRowLabel = fullRowRow.createEl('label', {
            text: t('backgroundFullRowLabel'), 
            cls: this.backgroundColorEnabled ? 'tables-plus-label' : 'tables-plus-label tables-plus-label-disabled'
        });
        
        const fullRowWrapper = fullRowRow.createDiv({cls: 'tables-plus-input-wrapper tables-plus-checkbox-only'});
        const fullRowCheckbox = fullRowWrapper.createEl('input', {
            type: 'checkbox',
            cls: 'tables-plus-checkbox'
        });
        fullRowCheckbox.checked = this.backgroundFullRow;
        fullRowCheckbox.disabled = !this.backgroundColorEnabled;
        
        fullRowCheckbox.addEventListener('change', (e) => {
            this.backgroundFullRow = (e.target as HTMLInputElement).checked;
        });


        const stretchRow = contentEl.createDiv({cls: 'tables-plus-row'});
        stretchRow.createEl('label', {
            text: t('stretchBackgroundLabel'), 
            cls: 'tables-plus-label'
        });
        
        const stretchWrapper = stretchRow.createDiv({cls: 'tables-plus-input-wrapper tables-plus-checkbox-only'});
        const stretchCheckbox = stretchWrapper.createEl('input', {
            type: 'checkbox',
            cls: 'tables-plus-checkbox'
        });
        stretchCheckbox.checked = this.plugin.settings.stretchBackgroundInCell;
        
        stretchCheckbox.addEventListener('change', (e) => {
            this.plugin.settings.stretchBackgroundInCell = (e.target as HTMLInputElement).checked;
        });


        const reusableRow = contentEl.createDiv({cls: 'tables-plus-row'});
        reusableRow.createEl('label', {
            text: t('reusableAutoInsertLabel'), 
            cls: 'tables-plus-label'
        });
        
        const reusableWrapper = reusableRow.createDiv({cls: 'tables-plus-input-wrapper tables-plus-checkbox-only'});
        const reusableCheckbox = reusableWrapper.createEl('input', {
            type: 'checkbox',
            cls: 'tables-plus-checkbox'
        });
        reusableCheckbox.checked = this.reusableAutoInsert;
        
        reusableCheckbox.addEventListener('change', (e) => {
            this.reusableAutoInsert = (e.target as HTMLInputElement).checked;
        });


        const presetsRow = contentEl.createDiv({cls: 'tables-plus-row'});
        presetsRow.createEl('label', {
            text: t('presetsLabel'), 
            cls: 'tables-plus-label'
        });
        
        const presetsWrapper = presetsRow.createDiv({cls: 'tables-plus-input-wrapper tables-plus-presets-buttons'});
        

        const savePresetButton = presetsWrapper.createEl('button', {
            cls: 'tables-plus-btn tables-plus-btn-icon'
        });
        savePresetButton.title = t('savePresetTooltip');
        savePresetButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        
        savePresetButton.addEventListener('click', async () => {
            await this.savePreset();
        });
        

        const selectPresetButton = presetsWrapper.createEl('button', {
            cls: 'tables-plus-btn tables-plus-btn-icon'
        });
        selectPresetButton.title = t('selectPresetTooltip');
        selectPresetButton.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>`;
        
        selectPresetButton.addEventListener('click', () => {
            new PresetSelectModal(this.app, this.plugin, this).open();
        });


        const buttonContainer = contentEl.createDiv({cls: 'tables-plus-buttons'});

        const saveButton = buttonContainer.createEl('button', {
            text: t('buttonOk'),
            cls: 'tables-plus-btn tables-plus-btn-primary'
        });
        saveButton.addEventListener('click', async () => {
            await this.plugin.log('=== НАЖАТА КНОПКА ОК В МОДАЛЬНОМ ОКНЕ ===');
            await this.plugin.log('Данные перед сохранением:', {
                file: this.file?.path,
                autoInsertText: this.autoInsertText,
                hotkey: this.plugin.settings.hotkey,
                allSettings: this.plugin.settings
            });
            
            if (this.file) {
                this.plugin.settings.autoInsertData[this.file.path] = this.autoInsertText;
                this.plugin.settings.backgroundColorData[this.file.path] = this.backgroundColor;
                this.plugin.settings.backgroundColorEnabled[this.file.path] = this.backgroundColorEnabled;
                this.plugin.settings.backgroundFullRow[this.file.path] = this.backgroundFullRow;
                this.plugin.settings.reusableAutoInsert[this.file.path] = this.reusableAutoInsert;
                await this.plugin.log('Настройки сохранены для файла:', {
                    path: this.file.path,
                    text: this.autoInsertText,
                    backgroundColor: this.backgroundColor,
                    backgroundColorEnabled: this.backgroundColorEnabled,
                    backgroundFullRow: this.backgroundFullRow,
                    reusableAutoInsert: this.reusableAutoInsert
                });
            }

            await this.plugin.saveSettings();
            

            if (this.plugin.autoInsertActive && this.file) {
                this.plugin.currentBackgroundColor = this.backgroundColor;
                this.plugin.currentBackgroundColorEnabled = this.backgroundColorEnabled;
                this.plugin.currentBackgroundFullRow = this.backgroundFullRow;
                this.plugin.currentReusableAutoInsert = this.reusableAutoInsert;
                await this.plugin.log('Обновлены текущие значения для активного режима автовставки:', {
                    backgroundColor: this.backgroundColor,
                    backgroundColorEnabled: this.backgroundColorEnabled,
                    backgroundFullRow: this.backgroundFullRow,
                    reusableAutoInsert: this.reusableAutoInsert
                });
            }
            
            if (this.file) {

                await this.saveToDataJson();
            }
            await this.plugin.log('=== МОДАЛЬНОЕ ОКНО ЗАКРЫТО ===');
            this.close();
        });

        const cancelButton = buttonContainer.createEl('button', {
            text: t('buttonCancel'),
            cls: 'tables-plus-btn tables-plus-btn-secondary'
        });
        cancelButton.addEventListener('click', () => {
            this.close();
        });
    }

    async saveToDataJson() {
        if (!this.file) return;
        
        const dataPath = this.app.vault.configDir + '/plugins/tables plus/data.json';
        let data: any = {};
        
        try {
            const existingData = await this.app.vault.adapter.read(dataPath);
            data = JSON.parse(existingData);
        } catch (e) {

        }
        

        if (!data.notes) {
            data.notes = {};
        }
        data.notes[this.file.path] = {
            autoInsertText: this.autoInsertText,
            lastModified: new Date().toISOString()
        };
        
        await this.app.vault.adapter.write(dataPath, JSON.stringify(data, null, 2));
    }

    async savePreset() {

        const nextId = this.plugin.settings.presets.length > 0 
            ? Math.max(...this.plugin.settings.presets.map(p => p.id)) + 1 
            : 1;
        
        const preset: Preset = {
            id: nextId,
            name: t('presetName', { id: String(nextId) }),
            autoInsertText: this.autoInsertText,
            hotkey: this.plugin.settings.hotkey,
            backgroundColor: this.backgroundColor,
            backgroundColorEnabled: this.backgroundColorEnabled,
            backgroundFullRow: this.backgroundFullRow,
            reusableAutoInsert: this.reusableAutoInsert
        };
        
        this.plugin.settings.presets.push(preset);
        await this.plugin.saveSettings();
        
        new Notice(t('presetSaved', { name: preset.name }));
    }

    applyPreset(preset: Preset) {
        this.autoInsertText = preset.autoInsertText;
        this.plugin.settings.hotkey = preset.hotkey;
        this.backgroundColor = preset.backgroundColor;
        this.backgroundColorEnabled = preset.backgroundColorEnabled;
        this.backgroundFullRow = preset.backgroundFullRow;
        this.reusableAutoInsert = preset.reusableAutoInsert;
        

        this.onOpen();
        
        new Notice(t('presetApplied', { name: preset.name }));
    }

    onClose() {
        const {contentEl} = this;
        contentEl.empty();
    }
}

class PresetSelectModal extends Modal {
    plugin: TablePlusPlugin;
    parentModal: AdditionalFunctionsModal;

    constructor(app: App, plugin: TablePlusPlugin, parentModal: AdditionalFunctionsModal) {
        super(app);
        this.plugin = plugin;
        this.parentModal = parentModal;
    }

    onOpen() {
        const {contentEl, modalEl} = this;
        
        modalEl.addClass('tables-plus-modal-container');
        
        const closeButton = modalEl.querySelector('.modal-close-button');
        if (closeButton) {
            (closeButton as HTMLElement).style.display = 'none';
        }
        
        contentEl.empty();
        contentEl.addClass('tables-plus-modal');

        contentEl.createEl('h2', {text: t('selectPreset')});

        if (this.plugin.settings.presets.length === 0) {

            const emptyDiv = contentEl.createDiv({cls: 'tables-plus-presets-empty'});
            emptyDiv.createEl('p', {text: t('emptyPresets'), cls: 'tables-plus-empty-text'});
        } else {

            const presetsContainer = contentEl.createDiv({cls: 'tables-plus-presets-container'});
            
            for (const preset of this.plugin.settings.presets) {
                const presetItem = presetsContainer.createDiv({cls: 'tables-plus-preset-item'});
                
                const presetName = presetItem.createEl('div', {
                    text: preset.name,
                    cls: 'tables-plus-preset-name'
                });
                

                const buttonsContainer = presetItem.createEl('div', {
                    cls: 'tables-plus-preset-buttons'
                });
                

                const editButton = buttonsContainer.createEl('button', {
                    cls: 'tables-plus-preset-edit'
                });
                editButton.innerHTML = '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAACXBIWXMAAA7DAAAOwwHHb6hkAAAAGXRFWHRTb2Z0d2FyZQB3d3cuaW5rc2NhcGUub3Jnm+48GgAAAY1JREFUSIm1k79Kw2AUR89tqjY+gS+Qrk3WImjBUdQpLuogguAsiA4+gC4ugg7+AZeSRXF2cTBT6beXvkPoIBFr+znYltqmJrXpHe+Fc77c342QQnmeZ+Tz+VOt9R7wISJntm1fA0gacMuyboGdgdGZ4zhHEwuUUofAedRMa32QmVQQhuEl8DJifPwvged5RrVavVFKrReLxTAMw7UoiYjMjS3o7PxeRHYBTym1MUoiIldjZTAi0KaIbNq2/ej7vmma5jOwIiLlIAi2Ews6p3intd6OGH8Cm47jPPm+b+ZyuYN6vX7hum4rkeCPU+yv3pf0N2Mz6L48Bg4w0263Vwebfwq6Lx+xll8lIuVGo7E/1I+DE/9yuoGWSqWvRIK04JGCNOFDgrThvwTTgPcE04JD50wtyzpKCH+o1WpbSeE9ATD0g0TAy0EQ7Lqu20oKB5BKpTJvGEYAzMbAE6+lvzLZbHZxWnCAjNZ6aVpw+MlgeaDXBHzgZNxAoyoLLABvwKuIvIrIW6FQeJ8E2l/fYCbPmKZnteQAAAAASUVORK5CYII=" style="width: 14px; height: 14px; opacity: 0.7; pointer-events: none;" />';
                editButton.title = 'Edit preset name';
                editButton.style.marginRight = '8px';
                editButton.style.position = 'relative';
                editButton.style.top = '1px';
                

                const enableEditMode = () => {

                    const input = document.createElement('input');
                    input.type = 'text';
                    input.value = preset.name;
                    input.className = 'tables-plus-preset-name-input';
                    input.style.cssText = 'flex: 1; padding: 4px 8px; margin-right: 8px; border: 1px solid var(--background-modifier-border); border-radius: 4px; background: var(--background-primary); color: var(--text-normal);';
                    

                    presetName.empty();
                    presetName.appendChild(input);
                    input.focus();
                    input.select();
                    

                    buttonsContainer.style.display = 'none';
                    

                    const editButtonsContainer = presetItem.createEl('div', {
                        cls: 'tables-plus-preset-buttons'
                    });
                    

                    const saveButton = editButtonsContainer.createEl('button', {
                        cls: 'tables-plus-preset-save'
                    });
                    saveButton.innerHTML = '✓';
                    saveButton.title = 'Save';
                    saveButton.style.marginRight = '8px';
                    

                    const cancelButton = editButtonsContainer.createEl('button', {
                        cls: 'tables-plus-preset-delete'
                    });
                    cancelButton.innerHTML = '✕';
                    cancelButton.title = 'Cancel';
                    

                    const saveChanges = async () => {
                        const newName = input.value.trim();
                        if (newName && newName !== '') {
                            const foundPreset = this.plugin.settings.presets.find(p => p.id === preset.id);
                            if (foundPreset) {
                                foundPreset.name = newName;
                                await this.plugin.saveSettings();
                                new Notice(`Preset renamed to "${foundPreset.name}"`);
                                this.onOpen();
                            }
                        }
                    };
                    

                    saveButton.onclick = (e) => {
                        e.stopPropagation();
                        saveChanges();
                    };
                    
                    cancelButton.onclick = (e) => {
                        e.stopPropagation();
                        this.onOpen();
                    };
                    

                    input.onkeydown = (e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            saveChanges();
                        } else if (e.key === 'Escape') {
                            e.preventDefault();
                            this.onOpen();
                        }
                    };
                };
                
                editButton.onclick = (e) => {
                    e.stopPropagation();
                    enableEditMode();
                };
                

                const deleteButton = buttonsContainer.createEl('button', {
                    cls: 'tables-plus-preset-delete'
                });
                deleteButton.innerHTML = '✕';
                deleteButton.title = t('deletePresetTooltip');
                
                deleteButton.onclick = async (e) => {
                    e.stopPropagation();
                    await this.deletePreset(preset.id);
                };
                
                presetItem.onclick = () => {
                    this.parentModal.applyPreset(preset);
                    this.close();
                };
                

                presetItem.addEventListener('mouseenter', () => {
                    presetItem.addClass('tables-plus-preset-item-hover');
                });
                
                presetItem.addEventListener('mouseleave', () => {
                    presetItem.removeClass('tables-plus-preset-item-hover');
                });
            }
        }


        const buttonContainer = contentEl.createDiv({cls: 'tables-plus-buttons'});
        const closeBtn = buttonContainer.createEl('button', {
            text: t('buttonClose'),
            cls: 'tables-plus-btn tables-plus-btn-secondary'
        });
        closeBtn.addEventListener('click', () => {
            this.close();
        });
    }

    async editPresetName(presetId: number, currentName: string) {
        const newName = prompt('Enter new preset name:', currentName);
        
        if (newName && newName.trim() !== '') {

            const preset = this.plugin.settings.presets.find(p => p.id === presetId);
            if (preset) {
                preset.name = newName.trim();
                await this.plugin.saveSettings();
                
                new Notice(`Preset renamed to "${preset.name}"`);
                

                this.onOpen();
            }
        }
    }

    async deletePreset(presetId: number) {

        this.plugin.settings.presets = this.plugin.settings.presets.filter(p => p.id !== presetId);
        await this.plugin.saveSettings();
        
        new Notice(t('presetDeleted'));
        

        this.onOpen();
    }

    onClose() {
        const {contentEl} = this;
        contentEl.empty();
    }
}

class TablePlusSettingTab extends PluginSettingTab {
    plugin: TablePlusPlugin;

    constructor(app: App, plugin: TablePlusPlugin) {
        super(app, plugin);
        this.plugin = plugin;
    }

    display(): void {
        const {containerEl} = this;
        containerEl.empty();

        containerEl.createEl('h2', {text: t('settingsTitle')});

        new Setting(containerEl)
            .setName(t('hotkeySettingName'))
            .setDesc(t('hotkeySettingDesc'))
            .addText(text => text
                .setPlaceholder(t('hotkeySettingPlaceholder'))
                .setValue(this.plugin.settings.hotkey)
                .setDisabled(true));


        if (Object.keys(this.plugin.settings.autoInsertData).length > 0) {
            containerEl.createEl('h3', {text: t('savedDataTitle')});
            
            for (const [path, text] of Object.entries(this.plugin.settings.autoInsertData)) {
                new Setting(containerEl)
                    .setName(path.split('/').pop() || path)
                    .setDesc(text as string)
                    .addButton(button => button
                        .setButtonText(t('deleteButton'))
                        .onClick(async () => {
                            delete this.plugin.settings.autoInsertData[path];
                            await this.plugin.saveSettings();
                            this.display();
                        }));
            }
        }
    }
}
