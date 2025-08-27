import { expect, driver, $ } from '@wdio/globals'

describe('test-01', () => {
    it('should wait for 2 seconds', async () => {
        console.log('Waiting for 2 seconds...');

        await driver.pause(2000)

        // Prove something is visible.
        await expect($('android.widget.FrameLayout')).toBeDisplayed()
    })
})

