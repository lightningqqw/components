import { SelectItemIndicator } from './SelectItemIndicator'
import {
  SelectContent,
  SelectItem,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from './index'
import { SelectItemText } from './SelectItemText'
import { useState } from 'react'

export function LearnSelectDemo() {
  const [value, setValue] = useState<string | undefined>('react')


  return (
    <section className="demo-card demo-card-wide">
      <div className="card-heading">
        <p className="card-kicker">Handwritten Primitive</p>
        <h2>Learn Select Demo</h2>
      </div>

      <p className="helper-text">
        This version is intentionally tiny, but it already has its own root
        state, item-level context, label registration, outside-click close, and
        selection indicator.
      </p>

      <SelectRoot value={value} onValueChange={setValue}>
        <SelectTrigger>
          <SelectValue placeholder="Pick a framework" />
          <span className="learn-select__chevron" aria-hidden="true">
            v
          </span>
        </SelectTrigger>


        <SelectPortal>
          <SelectContent>
            <SelectItem value="react">
              <SelectItemText>React</SelectItemText>
              <SelectItemIndicator>✓</SelectItemIndicator>
            </SelectItem>
            <SelectItem value="vue">
              <SelectItemText>Vue</SelectItemText>
              <SelectItemIndicator>✓</SelectItemIndicator>
            </SelectItem>
            <SelectItem value="solid">
              <SelectItemText>Solid</SelectItemText>
              <SelectItemIndicator>✓</SelectItemIndicator>
            </SelectItem>

            <SelectItem value="svelte">
              <SelectItemText>Svelte</SelectItemText>
              <SelectItemIndicator>✓</SelectItemIndicator>
            </SelectItem>

            <SelectItem value="angular">
              <SelectItemText>Angular</SelectItemText>
              <SelectItemIndicator>✓</SelectItemIndicator>
            </SelectItem>

            <SelectItem value="ember">
              <SelectItemText>Ember</SelectItemText>
              <SelectItemIndicator>✓</SelectItemIndicator>
            </SelectItem>

          </SelectContent>
        </SelectPortal>

      </SelectRoot>

      <p className="helper-text">
        Try opening it, selecting an item, clicking outside, and pressing
        <code>Escape</code>.
      </p>
    </section>
  )
}
